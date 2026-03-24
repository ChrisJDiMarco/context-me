'use client';

import { useState } from 'react';
import { CONNECTIONS, Connection, MODEL_COLORS, SCOPE_TAG_CLASSES } from '@/lib/data';

export default function ConnectionsView() {
  const [conns, setConns] = useState<Connection[]>(CONNECTIONS);
  const [tab, setTab] = useState<'live' | 'available'>('live');

  function toggleConn(id: string) {
    setConns((c) => c.map((x) => (x.id === id ? { ...x, on: !x.on } : x)));
  }

  const filtered = tab === 'live' ? conns.filter((c) => c.on) : conns.filter((c) => !c.on);
  const liveConns = conns.filter((c) => c.on);

  return (
    <div>
      <div className="page-tabs">
        {(['live', 'available'] as const).map((t) => (
          <button
            key={t}
            className={`page-tab ${tab === t ? 'active' : ''}`}
            onClick={() => setTab(t)}
          >
            {t === 'live'
              ? `Live (${conns.filter((c) => c.on).length})`
              : `Available (${conns.filter((c) => !c.on).length})`}
          </button>
        ))}
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-hd">
          <span className="card-title">
            {tab === 'live' ? 'Active connections' : 'Available to connect'}
          </span>
          <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--ink-m)' }}>
            All access proxied · every action logged
          </span>
        </div>
        <div className="card-body" style={{ padding: '0 22px' }}>
          {filtered.length === 0 && (
            <div className="empty" style={{ padding: '32px 0' }}>
              <div style={{ fontSize: 13, color: 'var(--ink-m)' }}>No connections here yet.</div>
            </div>
          )}
          {filtered.map((c) => (
            <div className="conn-row" key={c.id}>
              <div className="conn-l">
                <div className="conn-ico">{c.ico}</div>
                <div>
                  <div className="conn-name">{c.name}</div>
                  <div className="conn-desc">{c.desc}</div>
                </div>
              </div>
              <div className="conn-r">
                <span className={`tag ${SCOPE_TAG_CLASSES[c.scope] ?? 'tag-gray'}`}>{c.scope}</span>
                <button
                  className={`toggle ${c.on ? 'on' : 'off'}`}
                  onClick={() => toggleConn(c.id)}
                  aria-label={`Toggle ${c.name}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {tab === 'live' && liveConns.length > 0 && (
        <div className="card">
          <div className="card-hd">
            <span className="card-title">Per-model tool permissions</span>
          </div>
          <div className="card-body" style={{ padding: '12px 22px' }}>
            {Object.entries(MODEL_COLORS).slice(0, 3).map(([m, c]) => (
              <div
                key={m}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(26,24,20,.04)',
                }}
              >
                <span className="mdot" style={{ background: c }} />
                <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink-s)', width: 90, flexShrink: 0 }}>
                  {m}
                </span>
                <div className="scope-sel">
                  {liveConns.map((cn) => (
                    <span key={cn.id} className="scope-opt selected">
                      {cn.ico} {cn.name.split(' ')[0]}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
