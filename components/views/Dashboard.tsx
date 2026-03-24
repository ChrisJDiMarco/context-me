'use client';

import { ViewId, MODEL_COLORS, AUDIT, SYNC_SUGGESTIONS } from '@/lib/data';

interface DashboardProps {
  setView: (v: ViewId) => void;
}

const STATS = [
  { n: '92%', l: 'Context completeness',    d: '+4% this week' },
  { n: '5',   l: 'Active model connections', d: 'Claude · Cursor · ChatGPT +2' },
  { n: '7',   l: 'Tool connections',         d: '4 live · 3 ready' },
  { n: '3',   l: 'Sync suggestions',         d: 'Review to keep context fresh' },
];

const HEALTH = [
  { label: 'Identity',    val: 98, color: 'var(--teal)' },
  { label: 'Goals',       val: 82, color: 'var(--teal)' },
  { label: 'Active ctx',  val: 74, color: 'var(--gold)' },
  { label: 'Stack',       val: 91, color: 'var(--teal)' },
  { label: 'Connections', val: 100, color: 'var(--teal)' },
];

const MODEL_READS: Record<string, string> = {
  Claude:     '47 reads',
  Cursor:     '12 reads',
  ChatGPT:    '3 reads',
  Gemini:     '1 read',
  Perplexity: '—',
};

const MODEL_SCOPES: Record<string, { cls: string; label: string }> = {
  Claude:     { cls: 'tag-teal', label: 'full' },
  Cursor:     { cls: 'tag-teal', label: 'code' },
  ChatGPT:    { cls: 'tag-gold', label: 'work' },
  Gemini:     { cls: 'tag-gray', label: 'read' },
  Perplexity: { cls: 'tag-gray', label: '—' },
};

export default function Dashboard({ setView }: DashboardProps) {
  return (
    <div>
      {/* Stat row */}
      <div className="stat-row">
        {STATS.map((s, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-n">{s.n}</div>
            <div className="stat-l">{s.l}</div>
            <div className="stat-delta">{s.d}</div>
          </div>
        ))}
      </div>

      <div className="grid-2" style={{ marginBottom: 16 }}>
        {/* Context health */}
        <div className="card">
          <div className="card-hd">
            <span className="card-title">Context health</span>
            <button className="sync-btn" onClick={() => setView('identity')}>Edit</button>
          </div>
          <div className="card-body">
            {HEALTH.map((h, i) => (
              <div className="health-row" key={i}>
                <span className="health-label">{h.label}</span>
                <div className="health-bar">
                  <div className="health-fill" style={{ width: h.val + '%', background: h.color }} />
                </div>
                <span className="health-val">{h.val}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Active models */}
        <div className="card">
          <div className="card-hd">
            <span className="card-title">Models using your context</span>
            <span className="tag tag-teal">Last 24h</span>
          </div>
          <div className="card-body" style={{ padding: '10px 22px' }}>
            {Object.entries(MODEL_COLORS).map(([m, c]) => (
              <div
                key={m}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(26,24,20,.04)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="mdot" style={{ background: c }} />
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink-s)' }}>{m}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-f)' }}>
                    {MODEL_READS[m]}
                  </span>
                  <span className={`tag ${MODEL_SCOPES[m].cls}`}>{MODEL_SCOPES[m].label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid-2">
        {/* Sync suggestions preview */}
        <div className="card">
          <div className="card-hd">
            <span className="card-title">Sync suggestions</span>
            <button className="sync-btn" onClick={() => setView('sync')}>View all →</button>
          </div>
          <div className="card-body" style={{ padding: '6px 22px' }}>
            {SYNC_SUGGESTIONS.map((s) => (
              <div
                key={s.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(26,24,20,.04)',
                }}
              >
                <span className="notif" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink-s)' }}>{s.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-m)' }}>Detected in {s.sessions} sessions</div>
                </div>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--teal)', fontWeight: 500 }}>New</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent audit */}
        <div className="card">
          <div className="card-hd">
            <span className="card-title">Recent access</span>
            <button className="sync-btn" onClick={() => setView('audit')}>Full log →</button>
          </div>
          <div className="card-body" style={{ padding: '6px 22px' }}>
            {AUDIT.slice(0, 5).map((a, i) => (
              <div key={i} className="audit-row" style={{ padding: '10px 0' }}>
                <span className="mdot" style={{ background: a.color, marginTop: 4, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink-s)' }}>{a.model}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-m)' }}>{a.action}</div>
                </div>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-f)', whiteSpace: 'nowrap' }}>
                  {a.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
