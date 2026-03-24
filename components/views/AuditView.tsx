'use client';

import { useState } from 'react';
import { AUDIT, MODEL_COLORS } from '@/lib/data';

const SCOPE_TAG: Record<string, string> = {
  full: 'tag-teal',
  code: 'tag-blue',
  work: 'tag-gold',
  read: 'tag-gray',
};

const MODEL_SUMMARY = [
  { model: 'Claude',  reads: 47, actions: 3, color: 'var(--violet)' },
  { model: 'Cursor',  reads: 12, actions: 0, color: 'var(--blue)'   },
  { model: 'ChatGPT', reads:  3, actions: 0, color: 'var(--teal)'   },
];

export default function AuditView() {
  const [filter, setFilter] = useState('All');
  const models = ['All', ...Object.keys(MODEL_COLORS)];
  const filtered = filter === 'All' ? AUDIT : AUDIT.filter((a) => a.model === filter);

  return (
    <div>
      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20, flexWrap: 'wrap' }}>
        {models.map((m) => (
          <button
            key={m}
            className={`sync-btn ${filter === m ? 'approve' : ''}`}
            onClick={() => setFilter(m)}
            style={{ cursor: 'pointer' }}
          >
            {m !== 'All' && (
              <span
                className="mdot"
                style={{ background: MODEL_COLORS[m], display: 'inline-block', marginRight: 5 }}
              />
            )}
            {m}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="card-hd">
          <span className="card-title">Access events</span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--ink-m)' }}>
            {filtered.length} events
          </span>
        </div>
        <div className="card-body" style={{ padding: '0 22px' }}>
          {filtered.map((a, i) => (
            <div className="audit-row" key={i}>
              <span className="mdot" style={{ background: a.color, marginTop: 5 }} />
              <div className="audit-main">
                <div className="audit-title">{a.model}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                  <span className={`tag ${SCOPE_TAG[a.scope] ?? 'tag-gray'}`}>{a.scope}</span>
                  <span className="audit-sub">{a.action}</span>
                </div>
              </div>
              <span className="audit-time">{a.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Usage summary */}
      <div className="grid-3" style={{ marginTop: 16 }}>
        {MODEL_SUMMARY.map((m) => (
          <div className="card" key={m.model}>
            <div className="card-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <span className="mdot" style={{ background: m.color }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ink-s)' }}>{m.model}</span>
              </div>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--ink-f)', marginBottom: 3 }}>
                READS (24H)
              </div>
              <div
                style={{
                  fontFamily: 'var(--serif)',
                  fontSize: 28,
                  fontWeight: 400,
                  letterSpacing: -1,
                  color: 'var(--ink)',
                }}
              >
                {m.reads}
              </div>
              <div
                style={{
                  fontFamily: 'var(--mono)',
                  fontSize: 10,
                  color: 'var(--ink-f)',
                  marginTop: 8,
                  marginBottom: 3,
                }}
              >
                TOOL ACTIONS
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: m.actions > 0 ? 'var(--teal)' : 'var(--ink-f)',
                }}
              >
                {m.actions} actions
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
