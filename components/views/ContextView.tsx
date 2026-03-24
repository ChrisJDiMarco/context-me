'use client';

import { useState } from 'react';
import { CONTEXT_FIELDS } from '@/lib/data';

export default function ContextView() {
  const [open, setOpen] = useState({ active: true, stack: false });

  function toggle(key: 'active' | 'stack') {
    setOpen((o) => ({ ...o, [key]: !o[key] }));
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <div className="tag tag-gold">Layer 02</div>
        <span style={{ fontSize: 13, color: 'var(--ink-m)' }}>
          semi-dynamic · updated weekly or when focus shifts
        </span>
      </div>

      {/* Active context */}
      <div className="section-block">
        <div className="section-hd" onClick={() => toggle('active')}>
          <div className="section-hd-l">
            <span className="tag tag-gold">Active</span>
            <span className="section-hd-title">Current sprint &amp; focus</span>
          </div>
          <span style={{ color: 'var(--ink-f)', fontSize: 12 }}>{open.active ? '▲' : '▼'}</span>
        </div>
        {open.active && (
          <div className="section-body">
            {CONTEXT_FIELDS.map((f) => (
              <div className="section-field" key={f.key}>
                <label>{f.key.toUpperCase()}</label>
                <textarea rows={2} defaultValue={f.value} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Stack context */}
      <div className="section-block">
        <div className="section-hd" onClick={() => toggle('stack')}>
          <div className="section-hd-l">
            <span className="tag tag-blue">Stack</span>
            <span className="section-hd-title">Technical context</span>
          </div>
          <span style={{ color: 'var(--ink-f)', fontSize: 12 }}>{open.stack ? '▲' : '▼'}</span>
        </div>
        {open.stack && (
          <div className="section-body">
            <div className="mini-md">
              <span className="h"># Stack</span>
              <br />
              <span className="k">frontend:</span> <span className="v">React, Next.js 14, Tailwind CSS</span>
              <br />
              <span className="k">backend:</span> <span className="v">Supabase, Edge Functions</span>
              <br />
              <span className="k">automation:</span> <span className="v">n8n (self-hosted), Apify, Make</span>
              <br />
              <span className="k">ai_apis:</span> <span className="v">Claude (Anthropic), OpenAI, Perplexity</span>
              <br />
              <span className="k">pm:</span> <span className="v">Monday.com, Notion, Linear</span>
              <br />
              <span className="k">deploy:</span> <span className="v">Vercel, Railway</span>
            </div>
            <button className="add-btn" style={{ marginTop: 14 }}>
              + Add field
            </button>
          </div>
        )}
      </div>

      {/* Generated preview */}
      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-hd">
          <span className="card-title">Markdown preview</span>
          <span className="tag tag-gray">Read-only</span>
        </div>
        <div className="card-body">
          <div className="mini-md">
            <span className="h"># Active Context</span>
            <br />
            <span className="k">sprint:</span> <span className="v">Thinklet iOS launch · Golden Thread v3</span>
            <br />
            <span className="k">focus:</span> <span className="v">iOS scope reduction + Reddit distribution</span>
            <br />
            <span className="k">blocker:</span> <span className="v">Solo dev after contractor left</span>
            <br />
            <span className="k">team:</span> <span className="v">Solo on Thinklet, Semrush content team</span>
            <br />
            <br />
            <span className="h"># Stack</span>
            <br />
            <span className="k">frontend:</span> <span className="v">React, Next.js 14</span>
            <br />
            <span className="k">backend:</span> <span className="v">Supabase</span>
            <br />
            <span className="k">automation:</span> <span className="v">n8n, Apify</span>
          </div>
        </div>
      </div>
    </div>
  );
}
