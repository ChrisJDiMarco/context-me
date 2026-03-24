# context.me

> Your personal context layer for AI — one endpoint, every model, you in control.

context.me gives you a single MCP endpoint that any AI model can query to understand who you are, what you're working on, and what tools you've authorized. You define the context. You control the access.

## What it does

- **Identity & Goals** — Store who you are, your communication style, current objectives
- **Active Context** — Keep your sprint focus, blockers, and stack up to date
- **Access Scopes** — Fine-grained per-model permissions (Claude gets full access, Cursor gets code only, etc.)
- **Connections** — Connect calendar, GitHub, Notion, n8n, and more — proxied through your endpoint
- **Sync Suggestions** — AI detects when your context has drifted from conversations and surfaces updates for you to approve
- **Audit Log** — Every read and action logged, by model, with scope and timestamp

## Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS custom properties (no Tailwind dependency)
- **Fonts**: Newsreader (serif), Outfit (sans), JetBrains Mono
- **Deploy**: Vercel-ready

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
context-me/
├── app/
│   ├── globals.css        # Design system & all styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Entry point
├── components/
│   ├── AppShell.tsx       # Main layout (sidebar + main)
│   ├── Sidebar.tsx        # Navigation sidebar
│   ├── Topbar.tsx         # Top bar with actions
│   └── views/             # One file per page section
│       ├── Dashboard.tsx
│       ├── IdentityView.tsx
│       ├── ContextView.tsx
│       ├── ScopesView.tsx
│       ├── ConnectionsView.tsx
│       ├── SyncView.tsx
│       ├── AuditView.tsx
│       └── SettingsView.tsx
└── lib/
    └── data.ts            # All constants and mock data
```

## Roadmap

- [ ] Supabase backend (auth + context storage)
- [ ] Real MCP server implementation
- [ ] Actual sync detection from conversation history
- [ ] Stripe billing integration
- [ ] API key management

## License

MIT
