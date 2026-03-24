/**
 * context.me — MCP Server Endpoint
 *
 * Implements the Model Context Protocol (2024-11-05) over HTTP.
 * AI clients point to: https://your-domain/api/mcp
 * with header: Authorization: Bearer <mcp_token>
 *
 * Supported methods:
 *   initialize, tools/list, tools/call, resources/list, resources/read
 */

import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// ── Auth helper ────────────────────────────────────────────────────────────────
async function getUserFromToken(token: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, display_name, plan')
    .eq('mcp_token', token)
    .single();
  if (error || !data) return null;
  return data;
}

// ── Context loader ─────────────────────────────────────────────────────────────
async function loadContext(userId: string) {
  const [{ data: contextRows }, { data: goals }] = await Promise.all([
    supabase.from('context_data').select('section, content').eq('user_id', userId),
    supabase.from('goals').select('*').eq('user_id', userId).order('created_at'),
  ]);

  const ctx: Record<string, unknown> = {};
  for (const row of contextRows ?? []) {
    ctx[row.section] = row.content;
  }
  ctx.goals = goals ?? [];
  return ctx;
}

// ── Log audit entry ────────────────────────────────────────────────────────────
async function logAccess(userId: string, model: string, scope: string, action: string) {
  await supabase.from('audit_log').insert({ user_id: userId, model, scope, action });
}

// ── MCP tool definitions ───────────────────────────────────────────────────────
const TOOLS = [
  {
    name: 'get_context',
    description: 'Get the full context for this user — identity, goals, active sprint, and stack.',
    inputSchema: {
      type: 'object',
      properties: {
        section: {
          type: 'string',
          enum: ['all', 'identity', 'goals', 'active', 'stack', 'style'],
          description: 'Which section to retrieve. Defaults to "all".',
        },
      },
    },
  },
  {
    name: 'update_context',
    description: 'Propose an update to a context section. Requires user approval — does NOT apply immediately.',
    inputSchema: {
      type: 'object',
      properties: {
        section: {
          type: 'string',
          enum: ['identity', 'goals', 'active', 'stack', 'style'],
        },
        content: {
          type: 'object',
          description: 'The proposed new content for this section.',
        },
        reason: {
          type: 'string',
          description: 'Why you think this update is needed.',
        },
      },
      required: ['section', 'content', 'reason'],
    },
  },
];

// ── MCP resource definitions ───────────────────────────────────────────────────
const RESOURCE_URIS = [
  { uri: 'context://identity', name: 'Identity', description: 'Who you are, your role, and communication style', mimeType: 'application/json' },
  { uri: 'context://goals',    name: 'Goals',    description: 'Your active goals with priorities and progress',   mimeType: 'application/json' },
  { uri: 'context://active',   name: 'Active Context', description: 'Current sprint, blockers, team, and focus', mimeType: 'application/json' },
  { uri: 'context://stack',    name: 'Stack',    description: 'Your technical stack and tools',                    mimeType: 'application/json' },
];

// ── JSON-RPC handler ───────────────────────────────────────────────────────────
function jsonrpc(id: unknown, result: unknown) {
  return { jsonrpc: '2.0', id, result };
}

function jsonrpcError(id: unknown, code: number, message: string) {
  return { jsonrpc: '2.0', id, error: { code, message } };
}

// ── Route handler ──────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  // 1. Auth
  const authHeader = req.headers.get('authorization') ?? '';
  const token = authHeader.replace('Bearer ', '').trim();
  if (!token) {
    return NextResponse.json(jsonrpcError(null, -32001, 'Missing Authorization header'), { status: 401 });
  }

  const user = await getUserFromToken(token);
  if (!user) {
    return NextResponse.json(jsonrpcError(null, -32001, 'Invalid token'), { status: 401 });
  }

  // 2. Parse JSON-RPC body
  let body: { jsonrpc: string; id: unknown; method: string; params?: Record<string, unknown> };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(jsonrpcError(null, -32700, 'Parse error'), { status: 400 });
  }

  const { id, method, params = {} } = body;
  const callerModel = (req.headers.get('x-model-name') ?? 'unknown').slice(0, 64);

  // 3. Dispatch
  switch (method) {
    case 'initialize':
      return NextResponse.json(jsonrpc(id, {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {}, resources: { subscribe: false } },
        serverInfo: { name: 'context.me', version: '0.1.0' },
      }));

    case 'tools/list':
      return NextResponse.json(jsonrpc(id, { tools: TOOLS }));

    case 'resources/list':
      return NextResponse.json(jsonrpc(id, { resources: RESOURCE_URIS }));

    case 'resources/read': {
      const uri = params.uri as string;
      const ctx = await loadContext(user.id);
      const section = uri.replace('context://', '');
      const data = section === 'goals' ? ctx.goals : ctx[section] ?? {};
      await logAccess(user.id, callerModel, 'read', `Read resource: ${uri}`);
      return NextResponse.json(jsonrpc(id, {
        contents: [{ uri, mimeType: 'application/json', text: JSON.stringify(data, null, 2) }],
      }));
    }

    case 'tools/call': {
      const toolName = params.name as string;
      const args = (params.arguments ?? {}) as Record<string, unknown>;

      if (toolName === 'get_context') {
        const section = (args.section as string) ?? 'all';
        const ctx = await loadContext(user.id);
        const result = section === 'all' ? ctx : { [section]: ctx[section] };
        await logAccess(user.id, callerModel, 'read', `get_context(${section})`);
        return NextResponse.json(jsonrpc(id, {
          content: [{ type: 'text', text: JSON.stringify(result, null, 2) }],
        }));
      }

      if (toolName === 'update_context') {
        // Queue as a sync suggestion — doesn't apply immediately
        const { section, content, reason } = args as { section: string; content: object; reason: string };
        await supabase.from('sync_suggestions').insert({
          user_id: user.id,
          title: `${callerModel} suggested update to ${section}`,
          description: reason,
          proposed_content: content,
          section,
          source_model: callerModel,
        }).select();
        await logAccess(user.id, callerModel, 'suggest', `Proposed update to ${section}`);
        return NextResponse.json(jsonrpc(id, {
          content: [{ type: 'text', text: `Update queued for your review in context.me. It will not apply until you approve it.` }],
        }));
      }

      return NextResponse.json(jsonrpcError(id, -32601, `Unknown tool: ${toolName}`));
    }

    default:
      return NextResponse.json(jsonrpcError(id, -32601, `Method not found: ${method}`));
  }
}

// CORS preflight
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Model-Name',
    },
  });
}
