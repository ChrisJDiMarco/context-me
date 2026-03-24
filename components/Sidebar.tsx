'use client';

import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { ViewId } from '@/lib/data';

interface SidebarProps {
  view: ViewId;
  setView: (v: ViewId) => void;
  syncCount?: number;
  userEmail?: string;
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

export default function Sidebar({ view, setView, userEmail }: SidebarProps) {
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  }

  const displayName = userEmail ? userEmail.split('@')[0] : 'You';
  const initials = displayName.slice(0, 2).toUpperCase();

  return (
    <aside className="sidebar">
      <div className="sb-top">
        <div className="sb-logo">
          context<span>.me</span>
        </div>
        <div className="sb-user">
          <div className="sb-avatar">{initials}</div>
          <div>
            <div className="sb-name">{displayName}</div>
            <div className="sb-plan">{userEmail ?? 'context.me'}</div>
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
        <button
          onClick={signOut}
          className="sb-item"
          style={{ color: 'var(--ink-f)', fontSize: 12, marginTop: 2 }}
        >
          <span className="ic">↩</span>
          Sign out
        </button>
      </div>
    </aside>
  );
}
