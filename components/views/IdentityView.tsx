'use client';

import { useState } from 'react';
import { IDENTITY_FIELDS, GOALS, Goal } from '@/lib/data';

type OpenSections = { identity: boolean; goals: boolean; style: boolean };

const STYLE_FIELDS = [
  { k: 'FORMAT',     v: 'Skip preamble. Lead with answer. Use BLUF structure.' },
  { k: 'LENGTH',     v: 'Concise by default. Expand only when depth is needed.' },
  { k: 'CODE STYLE', v: 'Functional React. No class components. TypeScript preferred.' },
  { k: 'AVOID',      v: 'Filler phrases, excessive hedging, unsolicited caveats.' },
];

export default function IdentityView() {
  const [fields, setFields] = useState<Record<string, string>>(
    IDENTITY_FIELDS.reduce((a, f) => ({ ...a, [f.key]: f.value }), {})
  );
  const [open, setOpen] = useState<OpenSections>({ identity: true, goals: false, style: false });
  const [goals, setGoals] = useState<Goal[]>(GOALS);
  const [saved, setSaved] = useState(false);

  function save() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function toggle(key: keyof OpenSections) {
    setOpen((o) => ({ ...o, [key]: !o[key] }));
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div className="tag tag-teal">Layer 01</div>
        <span style={{ fontSize: 13, color: 'var(--ink-m)' }}>mostly static · updated occasionally</span>
      </div>

      {/* Identity section */}
      <div className="section-block">
        <div className="section-hd" onClick={() => toggle('identity')}>
          <div className="section-hd-l">
            <span className="tag tag-teal">Identity</span>
            <span className="section-hd-title">Who you are</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="section-hd-meta">5 fields · 98% complete</span>
            <span style={{ color: 'var(--ink-f)', fontSize: 12 }}>{open.identity ? '▲' : '▼'}</span>
          </div>
        </div>
        {open.identity && (
          <div className="section-body">
            {IDENTITY_FIELDS.map((f) => (
              <div className="section-field" key={f.key}>
                <label>{f.key.toUpperCase()}</label>
                {f.key === 'tone' || f.key === 'expertise' ? (
                  <textarea
                    rows={2}
                    value={fields[f.key]}
                    onChange={(e) => setFields((p) => ({ ...p, [f.key]: e.target.value }))}
                  />
                ) : (
                  <input
                    value={fields[f.key]}
                    onChange={(e) => setFields((p) => ({ ...p, [f.key]: e.target.value }))}
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Goals section */}
      <div className="section-block">
        <div className="section-hd" onClick={() => toggle('goals')}>
          <div className="section-hd-l">
            <span className="tag tag-gold">Goals</span>
            <span className="section-hd-title">What you&apos;re trying to achieve</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="section-hd-meta">{goals.length} active goals</span>
            <span style={{ color: 'var(--ink-f)', fontSize: 12 }}>{open.goals ? '▲' : '▼'}</span>
          </div>
        </div>
        {open.goals && (
          <div className="section-body">
            {goals.map((g, i) => (
              <div
                key={i}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 80px 100px',
                  gap: 10,
                  alignItems: 'center',
                  marginBottom: 12,
                  padding: '10px 0',
                  borderBottom: '1px solid rgba(26,24,20,.04)',
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--ink-s)', marginBottom: 6 }}>
                    {g.goal}
                  </div>
                  <div className="prog-bar">
                    <div className="prog-fill" style={{ width: g.progress + '%' }} />
                  </div>
                  <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--teal)', marginTop: 4 }}>
                    {g.progress}% complete
                  </div>
                </div>
                <span className={`tag ${g.priority === 'P1' ? 'tag-terra' : 'tag-gold'}`}>{g.priority}</span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--ink-m)' }}>{g.deadline}</span>
              </div>
            ))}
            <button
              className="add-btn"
              onClick={() =>
                setGoals((p) => [...p, { goal: 'New goal', priority: 'P2', deadline: '—', progress: 0 }])
              }
            >
              + Add goal
            </button>
          </div>
        )}
      </div>

      {/* Style section */}
      <div className="section-block">
        <div className="section-hd" onClick={() => toggle('style')}>
          <div className="section-hd-l">
            <span className="tag tag-violet">Style</span>
            <span className="section-hd-title">Output preferences</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="section-hd-meta">4 preferences set</span>
            <span style={{ color: 'var(--ink-f)', fontSize: 12 }}>{open.style ? '▲' : '▼'}</span>
          </div>
        </div>
        {open.style && (
          <div className="section-body">
            {STYLE_FIELDS.map((f, i) => (
              <div className="section-field" key={i}>
                <label>{f.k}</label>
                <input defaultValue={f.v} />
              </div>
            ))}
          </div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
        <button className="tb-pill primary" onClick={save} style={{ fontFamily: 'var(--sans)' }}>
          {saved ? '✓ Saved' : 'Save changes'}
        </button>
        <button className="tb-pill ghost" style={{ fontFamily: 'var(--sans)' }}>
          Preview as markdown
        </button>
      </div>
    </div>
  );
}
