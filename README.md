# context.me

> Your personal context layer for AI — one MCP endpoint, every model, you in control.

[![MIT License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org)

context.me gives you a single MCP endpoint that any AI model can query to understand who you are, what you're working on, and what tools you've authorized. You define the context. You control the access. Every read is logged.

**Live demo:** [context.me](https://context-me.vercel.app) &nbsp;·&nbsp; **Self-host in 5 minutes** ↓

---

## What it does

- **Identity & Goals** — Store who you are, your role, communication style, and active objectives
- **Active Context** — Current sprint, blockers, stack, and team
- **Per-model access scopes** — Claude gets full access, Cursor gets code only, Gemini gets read-only
- **Tool connections** — Calendar, GitHub, Notion, n8n — all proxied through your endpoint
- **Sync suggestions** — AI detects when your context has drifted and surfaces updates for you to approve
- **Audit log** — Every read and action logged by model, scope, and timestamp
- **Real MCP endpoint** — `POST /api/mcp` with Bearer token auth, full JSON-RPC 2.0

---

## Self-host in 5 minutes

### 1. Clone and install

```bash
git clone https://github.com/ChrisJDiMarco/context-me
cd context-me
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → New project (free tier works)
2. **Project Settings → API** → copy `Project URL`, `anon public` key, and `service_role` key

### 3. Set environment variables

```bash
cp .env.example .env.local
# Fill in your 3 Supabase values
```

### 4. Run the database schema

1. Go to your Supabase dashboard → **SQL Editor → New query**
2. Paste the contents of `supabase/schema.sql`
3. Click **Run**

### 5. Start the app

```bash
npm run dev
# → http://localhost:3000
```

Sign up, fill in your context, copy your MCP token from Settings, and point your AI client at:

```
https://your-domain/api/mcp
Authorization: Bearer YOUR_MCP_TOKEN
```

---

## Deploy to Vercel (1 click)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ChrisJDiMarco/context-me)

Add the 3 environment variables in Vercel's dashboard during deployment.

---

## Connecting to Claude

In Claude's settings, add a custom MCP server:

```json
{
  "mcpServers": {
    "context.me": {
      "url": "https://your-domain/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_MCP_TOKEN"
      }
    }
  }
}
```

Claude can then call `get_context` to know who you are before every conversation.

---

## MCP API reference

**Endpoint:** `POST /api/mcp`
**Auth:** `Authorization: Bearer <mcp_token>` (find yours in Settings)

| Method | Description |
|--------|-------------|
| `initialize` | Handshake — returns server capabilities |
| `tools/list` | List available tools |
| `resources/list` | List context resources |
| `resources/read` | Read a specific context section |
| `tools/call: get_context` | Get full or partial context as JSON |
| `tools/call: update_context` | Propose a context update (queued for your approval) |

---

## Stack

- **Framework**: Next.js 14 (App Router)
- **Auth + Database**: Supabase (free tier)
- **Language**: TypeScript (strict)
- **Styling**: CSS custom properties (zero dependencies)
- **Deploy**: Vercel

---

## Project structure

```
context-me/
├── app/
│   ├── (auth)/login/      # Sign in page
│   ├── (auth)/signup/     # Sign up page
│   ├── api/mcp/           # The real MCP server endpoint
│   ├── dashboard/         # Protected app (requires auth)
│   └── page.tsx           # Landing page
├── components/
│   ├── AppShell.tsx
│   ├── Sidebar.tsx
│   ├── Topbar.tsx
│   └── views/             # 8 view components
├── lib/
│   ├── supabase/          # Client + server Supabase helpers
│   └── data.ts            # Constants and types
├── middleware.ts           # Auth route protection
└── supabase/
    └── schema.sql          # Run this once in Supabase SQL editor
```

---

## Roadmap

- [ ] OAuth connections (Google Calendar, GitHub, Notion)
- [ ] Real sync detection from conversation history
- [ ] Stripe billing (free / Pro tiers)
- [ ] Claude Desktop config auto-generator
- [ ] context.me hosted domain

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT — yours to fork, self-host, and build on.
