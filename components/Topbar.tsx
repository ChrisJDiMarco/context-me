'use client';

import { ViewId, VIEW_TITLES } from '@/lib/data';

interface TopbarProps {
  view: ViewId;
}

export default function Topbar({ view }: TopbarProps) {
  return (
    <div className="topbar">
      <span className="topbar-title">{VIEW_TITLES[view]}</span>
      <div className="topbar-r">
        <button className="tb-pill ghost" style={{ fontFamily: 'var(--sans)' }}>
          <svg
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          Ask my context
        </button>
        <button className="tb-pill primary" style={{ fontFamily: 'var(--sans)' }}>
          + Add context
        </button>
      </div>
    </div>
  );
}
