// ─── Types ───────────────────────────────────────────────────────────────────

export type ViewId =
  | 'dashboard'
  | 'identity'
  | 'context'
  | 'scopes'
  | 'connections'
  | 'sync'
  | 'audit'
  | 'settings';

export interface NavItem {
  id: ViewId;
  label: string;
  icon: string;
  section: string | null;
  badge?: string;
  badgeColor?: 'teal' | 'terra';
}

export interface Goal {
  goal: string;
  priority: 'P1' | 'P2' | 'P3';
  deadline: string;
  progress: number;
}

export interface ContextField {
  key: string;
  label: string;
  value: string;
}

export interface Connection {
  id: string;
  ico: string;
  name: string;
  desc: string;
  scope: string;
  on: boolean;
}

export interface SyncSuggestion {
  id: number;
  title: string;
  desc: string;
  sessions: number;
  approved: boolean;
}

export interface AuditEntry {
  model: string;
  scope: string;
  action: string;
  time: string;
  color: string;
}

// ─── Navigation ──────────────────────────────────────────────────────────────

export const NAV: NavItem[] = [
  { id: 'dashboard',   label: 'Dashboard',        icon: '⬡', section: null },
  { id: 'identity',    label: 'Identity & Goals',  icon: '◉', section: 'context' },
  { id: 'context',     label: 'Active Context',    icon: '◈', section: 'context' },
  { id: 'scopes',      label: 'Access Scopes',     icon: '◫', section: 'access' },
  { id: 'connections', label: 'Connections',        icon: '⬡', section: 'access', badge: '2', badgeColor: 'teal' },
  { id: 'sync',        label: 'Sync Suggestions',  icon: '◑', section: 'activity', badge: '3', badgeColor: 'terra' },
  { id: 'audit',       label: 'Audit Log',         icon: '◳', section: 'activity' },
  { id: 'settings',    label: 'Settings',          icon: '◎', section: 'account' },
];

export const VIEW_TITLES: Record<ViewId, string> = {
  dashboard:   'Dashboard',
  identity:    'Identity & Goals',
  context:     'Active Context',
  scopes:      'Access Scopes',
  connections: 'Connections',
  sync:        'Sync Suggestions',
  audit:       'Audit Log',
  settings:    'Settings',
};

// ─── Models ──────────────────────────────────────────────────────────────────

export const MODEL_COLORS: Record<string, string> = {
  Claude:     'var(--violet)',
  ChatGPT:    'var(--teal)',
  Cursor:     'var(--blue)',
  Gemini:     'var(--gold)',
  Perplexity: 'var(--terra)',
};

// ─── Access Scopes ───────────────────────────────────────────────────────────

export const PERMISSIONS = [
  'Identity',
  'Goals',
  'Projects',
  'Stack',
  'Calendar',
  'GitHub',
  'n8n',
  'Notion',
];

export type PermissionMatrix = Record<string, number[]>;

export const INITIAL_PERMS: PermissionMatrix = {
  Claude:     [1, 1, 1, 1, 1, 1, 1, 1],
  ChatGPT:    [1, 0, 1, 0, 1, 0, 0, 1],
  Cursor:     [0, 0, 0, 1, 0, 1, 1, 0],
  Gemini:     [1, 0, 0, 0, 1, 0, 0, 0],
  Perplexity: [0, 0, 1, 0, 0, 0, 0, 0],
};

// ─── Connections ─────────────────────────────────────────────────────────────

export const CONNECTIONS: Connection[] = [
  { id: 'cal',    ico: '📅', name: 'Google Calendar', desc: 'Read events, check availability, suggest times',               scope: 'schedule',   on: true  },
  { id: 'n8n',    ico: '⚡', name: 'n8n Workflows',   desc: 'Trigger automations, read execution logs',                    scope: 'execute',    on: true  },
  { id: 'gh',     ico: '📦', name: 'GitHub',           desc: 'Read code, browse repos, create issues',                      scope: 'read',       on: true  },
  { id: 'notion', ico: '📝', name: 'Notion',           desc: 'Search pages, read databases, create entries',                scope: 'read+write', on: true  },
  { id: 'gmail',  ico: '📬', name: 'Gmail',            desc: "Search, draft replies — never sends without approval",        scope: 'draft',      on: false },
  { id: 'slack',  ico: '💬', name: 'Slack',            desc: 'Read channels, post messages (approval gate)',                scope: 'read',       on: false },
  { id: 'lin',    ico: '💼', name: 'Linear',           desc: 'View issues, create and update tickets',                      scope: 'read+write', on: false },
];

// ─── Sync Suggestions ────────────────────────────────────────────────────────

export const SYNC_SUGGESTIONS: SyncSuggestion[] = [
  { id: 1, title: 'Goal update detected',  desc: 'Focus shifted from user growth to monetization mentioned across 4 recent sessions.', sessions: 4, approved: false },
  { id: 2, title: 'Stack migration',        desc: 'Firebase → Supabase referenced across 3 conversations over the past week.',           sessions: 3, approved: false },
  { id: 3, title: 'New project detected',   desc: 'Multiple references to "context.me" with context about MCP endpoint launch.',         sessions: 5, approved: false },
];

// ─── Audit Log ───────────────────────────────────────────────────────────────

export const AUDIT: AuditEntry[] = [
  { model: 'Claude',     scope: 'full', action: 'Read identity + goals + projects',             time: '2 min ago',   color: 'var(--violet)' },
  { model: 'Cursor',     scope: 'code', action: 'Read stack + GitHub context',                  time: '18 min ago',  color: 'var(--blue)'   },
  { model: 'Claude',     scope: 'full', action: 'Triggered n8n workflow: golden-thread-v2',     time: '1 hr ago',    color: 'var(--violet)' },
  { model: 'ChatGPT',    scope: 'work', action: 'Read identity + projects',                      time: '3 hr ago',    color: 'var(--teal)'   },
  { model: 'Claude',     scope: 'full', action: 'Read events from Google Calendar',             time: '5 hr ago',    color: 'var(--violet)' },
  { model: 'Gemini',     scope: 'read', action: 'Read identity section only',                   time: 'Yesterday',   color: 'var(--gold)'   },
  { model: 'Cursor',     scope: 'code', action: 'Read GitHub repos list',                       time: 'Yesterday',   color: 'var(--blue)'   },
  { model: 'Claude',     scope: 'full', action: 'Created GitHub issue: context.me MCP spec',   time: '2 days ago',  color: 'var(--violet)' },
];

// ─── Identity Fields ─────────────────────────────────────────────────────────

export const IDENTITY_FIELDS: ContextField[] = [
  { key: 'name',      label: 'Name',                value: 'Chris DiMarco' },
  { key: 'role',      label: 'Role',                value: 'AI Systems Consultant · Founder @ Thinklet.io' },
  { key: 'tone',      label: 'Communication style', value: 'Direct, technical, minimal filler. Skip preamble, lead with the answer.' },
  { key: 'expertise', label: 'Expertise',           value: 'n8n automation, prompt engineering, React, AI content systems, SEO workflows' },
  { key: 'mission',   label: 'Mission',             value: 'Build Thinklet.io to 10K users. Systematize AI content for Semrush.' },
];

export const GOALS: Goal[] = [
  { goal: 'Ship Thinklet iOS beta',         priority: 'P1', deadline: 'Apr 2025', progress: 64 },
  { goal: 'Golden Thread v3 launch',        priority: 'P1', deadline: 'Apr 2025', progress: 38 },
  { goal: 'Semrush pillar post published',  priority: 'P2', deadline: 'Mar 2025', progress: 90 },
  { goal: 'context.me waitlist: 1,000',     priority: 'P2', deadline: 'May 2025', progress: 12 },
];

// ─── Active Context Fields ───────────────────────────────────────────────────

export const CONTEXT_FIELDS: ContextField[] = [
  { key: 'sprint',  label: 'Current sprint / focus', value: 'Thinklet iOS launch · Golden Thread v3 architecture' },
  { key: 'blocker', label: 'Current blocker',         value: 'Solo dev after contractor left. Need to scope iOS down.' },
  { key: 'stack',   label: 'Stack',                   value: 'React, Next.js, Supabase, n8n, Claude API, Apify, Monday.com' },
  { key: 'team',    label: 'Team',                    value: 'Solo on Thinklet. Semrush content team for blog work.' },
];

// ─── Scope tag colors ─────────────────────────────────────────────────────────

export const SCOPE_TAG_CLASSES: Record<string, string> = {
  schedule:    'tag-gold',
  execute:     'tag-violet',
  read:        'tag-gray',
  'read+write': 'tag-teal',
  draft:       'tag-blue',
};
