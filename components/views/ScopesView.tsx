'use client';

import { useState } from 'react';
import { PERMISSIONS, INITIAL_PERMS, MODEL_COLORS, PermissionMatrix } from '@/lib/data';

const PRESETS = [
  { label: 'Full access',  desc: 'All context + all tools',          color: 'var(--teal)' },
  { label: 'Work only',    desc: 'Identity + projects + calendar',    color: 'var(--gold)' },
  { label: 'Code scope',   desc: 'Stack + GitHub only',               color: 'var(--blue)' },
  { label: 'Read only',    desc: 'Identity only — no tools',          color: 'var(--ink-m)' },
  { label: 'Research',     desc: 'Identity + goals + projects',       color: 'var(--violet)' },
  { label: 'No access',    desc: 'Revoke all permissions',            color: 'var(--terra)' },
];

function scopeLabel(bits: number[]) {
  const count = bits.filter(Boolean).length;
  if (count === PERMISSIONS.length) return <span className="tag tag-teal">Full access</span>;
  if (count === 0) return <span className="tag tag-gray">No access</span>;
  if (bits[3] && bits[5]) return <span className="tag tag-blue">Code scope</span>;
  if (count <= 3) return <span className="tag tag-gold">Limited</span>;
  return <span className="tag tag-gold">Work scope</span>;
}

export default function ScopesView() {
  const [perms, setPerms] = useState<PermissionMatrix>({ ...INITIAL_PERMS });
  const [saved, setSaved] = useState(false);

  function toggle(model: string, i: number) {
    setPerms((p) => ({
      ...p,
      [model]: p[model].map((v, j) => (j === i ? (v ? 0 : 1) : v)),
    }));
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div className="tag tag-violet">Access matrix</div>
        <span style={{ fontSize: 13, color: 'var(--ink-m)' }}>
          Click cells to toggle. Each model sees only what you grant.
        </span>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <div className="card-body" style={{ padding: 0, overflowX: 'auto' }}>
          <table className="matrix-table">
            <thead>
              <tr>
                <th style={{ width: 130 }}>Model</th>
                <th style={{ width: 80 }}>Scope</th>
                {PERMISSIONS.map((p) => (
                  <th key={p}>{p}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(perms).map(([model, bits]) => (
                <tr key={model}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="mdot" style={{ background: MODEL_COLORS[model] }} />
                      <span style={{ fontWeight: 500, fontSize: 13, color: 'var(--ink-s)' }}>{model}</span>
                    </div>
                  </td>
                  <td style={{ textAlign: 'left' }}>{scopeLabel(bits)}</td>
                  {bits.map((v, i) => (
                    <td key={i} onClick={() => toggle(model, i)} style={{ cursor: 'pointer' }}>
                      <span className={v ? 'perm-on' : 'perm-off'}>{v ? '●' : '○'}</span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick presets */}
      <div className="card">
        <div className="card-hd">
          <span className="card-title">Quick presets</span>
        </div>
        <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {PRESETS.map((p, i) => (
            <button
              key={i}
              className="sync-btn"
              style={{ padding: '10px 14px', borderRadius: 10, textAlign: 'left', cursor: 'pointer' }}
            >
              <div style={{ fontWeight: 600, fontSize: 12, color: p.color, marginBottom: 2 }}>{p.label}</div>
              <div style={{ fontSize: 11, color: 'var(--ink-m)' }}>{p.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
        <button
          className="tb-pill primary"
          onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}
          style={{ fontFamily: 'var(--sans)' }}
        >
          {saved ? '✓ Saved' : 'Save scope changes'}
        </button>
      </div>
    </div>
  );
}
