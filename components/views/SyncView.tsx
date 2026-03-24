'use client';

import { useState } from 'react';
import { SYNC_SUGGESTIONS, SyncSuggestion } from '@/lib/data';

const VERSION_HISTORY = [
  { title: 'Goals updated',       sub: 'P1 → Monetization focus added',               time: 'Mar 18, 2:14pm' },
  { title: 'Stack updated',        sub: 'Firebase replaced with Supabase',              time: 'Mar 15, 9:40am' },
  { title: 'New project added',    sub: 'context.me waitlist project created',          time: 'Mar 12, 4:22pm' },
  { title: 'Identity updated',     sub: 'Role updated: Founder @ Thinklet added',       time: 'Mar 8, 11:05am' },
];

export default function SyncView() {
  const [suggestions, setSuggestions] = useState<SyncSuggestion[]>(SYNC_SUGGESTIONS);

  function approve(id: number) {
    setSuggestions((s) => s.map((x) => (x.id === id ? { ...x, approved: true } : x)));
  }

  function dismiss(id: number) {
    setSuggestions((s) => s.filter((x) => x.id !== id));
  }

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--ink-m)' }}>
          Detected from conversation history across all connected models · You approve every change
        </span>
      </div>

      {suggestions.length === 0 && (
        <div className="card">
          <div className="empty">
            <div className="empty-ico">✓</div>
            <div className="empty-title">All caught up</div>
            <div className="empty-desc">No pending suggestions. Your context is up to date.</div>
          </div>
        </div>
      )}

      {suggestions.map((s) => (
        <div className="sync-card" key={s.id} style={{ opacity: s.approved ? 0.5 : 1 }}>
          <span className="sync-dot2" />
          <div className="sync-body">
            <div className="sync-title">{s.title}</div>
            <div className="sync-desc">{s.desc}</div>
            <div
              style={{
                fontFamily: 'var(--mono)',
                fontSize: 10,
                color: 'var(--ink-f)',
                marginBottom: 10,
              }}
            >
              Detected in {s.sessions} sessions · Confidence: high
            </div>
            {s.approved ? (
              <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--teal)', fontWeight: 500 }}>
                ✓ Approved — pending save
              </span>
            ) : (
              <div className="sync-acts">
                <button className="sync-btn approve" onClick={() => approve(s.id)}>Approve</button>
                <button className="sync-btn" onClick={() => dismiss(s.id)}>Dismiss</button>
                <button className="sync-btn">Edit first</button>
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Version history */}
      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-hd">
          <span className="card-title">Version history</span>
          <span className="tag tag-gray">Last 14 days</span>
        </div>
        <div className="card-body">
          <div className="timeline">
            {VERSION_HISTORY.map((t, i) => (
              <div className="tl-item" key={i}>
                <span className="tl-dot" />
                <div className="tl-title">{t.title}</div>
                <div className="tl-sub">{t.sub}</div>
                <div className="tl-time">{t.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
