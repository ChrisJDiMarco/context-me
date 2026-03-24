'use client';

const PLAN_FEATURES = [
  'Unlimited context modes',
  'Unlimited connections',
  'Goal tracking + learning',
  'Ask Your Context chat',
  '90-day audit trail',
];

export default function SettingsView() {
  return (
    <div>
      <div className="grid-2" style={{ marginBottom: 16 }}>
        {/* MCP endpoint */}
        <div className="card">
          <div className="card-hd">
            <span className="card-title">MCP endpoint</span>
            <span className="tag tag-teal">Live</span>
          </div>
          <div className="card-body">
            <div className="mini-md" style={{ marginBottom: 12 }}>
              <span className="h">Your universal MCP URL</span>
            </div>
            <div
              style={{
                background: 'var(--cream)',
                border: '1px solid var(--ink-g)',
                borderRadius: 8,
                padding: '10px 14px',
                fontFamily: 'var(--mono)',
                fontSize: 12,
                color: 'var(--ink-s)',
                marginBottom: 12,
                wordBreak: 'break-all',
              }}
            >
              https://mcp.context.me/u/cdimarco-x7k2
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="sync-btn approve" style={{ cursor: 'pointer' }}>Copy URL</button>
              <button className="sync-btn" style={{ cursor: 'pointer' }}>Regenerate key</button>
            </div>
          </div>
        </div>

        {/* Plan */}
        <div className="card">
          <div className="card-hd">
            <span className="card-title">Plan</span>
          </div>
          <div className="card-body">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span
                style={{
                  fontFamily: 'var(--serif)',
                  fontSize: 32,
                  fontWeight: 400,
                  letterSpacing: -1,
                }}
              >
                Pro
              </span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--ink-m)' }}>
                $12/mo · renews Apr 1
              </span>
            </div>
            {PLAN_FEATURES.map((f, i) => (
              <div
                key={i}
                style={{
                  fontSize: 13,
                  color: 'var(--ink-m)',
                  padding: '5px 0',
                  borderBottom: '1px solid rgba(26,24,20,.04)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span style={{ color: 'var(--teal)', fontSize: 12, fontWeight: 600 }}>✓</span> {f}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Danger zone */}
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-hd">
          <span className="card-title">Danger zone</span>
        </div>
        <div className="card-body">
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              className="sync-btn"
              style={{ cursor: 'pointer', borderColor: 'var(--gold)', color: 'var(--gold)' }}
            >
              Export context.md
            </button>
            <button
              className="sync-btn"
              style={{ cursor: 'pointer', borderColor: 'var(--terra)', color: 'var(--terra)' }}
            >
              Delete all context
            </button>
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-f)', marginTop: 10 }}>
            Export downloads a plain markdown file. Your context is yours — always.
          </div>
        </div>
      </div>
    </div>
  );
}
