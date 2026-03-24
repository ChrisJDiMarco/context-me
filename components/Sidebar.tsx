'use client';

import { ViewId } from '@/lib/data';

interface SidebarProps {
  view: ViewId;
  setView: (v: ViewId) => void;
  syncCount?: number;
}

const NAV_SECTIONS = [
  {
    label: null,
    items: [{ id: 'dashboard' as ViewId, label: 'Dashboard', icon: '⬡' }],
  },
  {
    label: 'Context',
    items: [
      { id: 'identity' as ViewId,  label: 'Identity & Goals', icon: '◉' },
      { id: 'context'  as ViewId,  label: 'Active Context',   icon: '◈' },
    ],
  },
  {
    label: 'Access',
    items: [
      { id: 'scopes'      as ViewId, label: 'Access Scopes', icon: '◫' },
      { id: 'connections' as ViewId, label: 'Connections',    icon: '⬡', badge: 'Live', badgeColor: 'teal' as const },
    ],
  },
  {
    label: 'Activity',
    items: [
      { id: 'sync'  as ViewId, label: 'Sync Suggestions', icon: '◑', badge: '3' },
      { id: 'audit' as ViewId, label: 'Audit Log',         icon: '◳' },
    ],
  },
  {
    label: 'Account',
    items: [{ id: 'settings' as ViewId, label: 'Settings', icon: '◎' }],
  },
];

export default function Sidebar({ view, setView }: SidebarProps) {
  return (
    <aside className="sidebar">
      <div className="sb-top">
        <div className="sb-logo">
          context<span>.me</span>
        </div>
        <div className="sb-user">
          <div className="sb-avatar">CD</div>
          <div>
            <div className="sb-name">Chris DiMarco</div>
            <div className="sb-plan">Pro · mcp.context.me/u/cdimarco</div>
          </div>
        </div>
      </div>

      <nav className="sb-nav">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label ?? 'top'}>
            {section.label && (
              <div className="sb-label">{section.label}</div>
            )}
            {section.items.map((item) => (
              <button
                key={item.id}
                className={`sb-item ${view === item.id ? 'active' : ''}`}
                onClick={() => setView(item.id)}
              >
                <span className="ic">{item.icon}</span>
                {item.label}
                {'badge' in item && item.badge && (
                  <span className={`sb-badge ${'badgeColor' in item && item.badgeColor === 'teal' ? 'teal' : ''}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        ))}
      </nav>

      <div className="sb-bottom">
        <div className="sb-status">
          <span className="pulse" />
          MCP endpoint live
        </div>
      </div>
    </aside>
  );
}
