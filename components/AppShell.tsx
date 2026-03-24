'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import Dashboard from './views/Dashboard';
import IdentityView from './views/IdentityView';
import ContextView from './views/ContextView';
import ScopesView from './views/ScopesView';
import ConnectionsView from './views/ConnectionsView';
import SyncView from './views/SyncView';
import AuditView from './views/AuditView';
import SettingsView from './views/SettingsView';
import { ViewId } from '@/lib/data';

interface AppShellProps {
  userId?: string;
  userEmail?: string;
}

export default function AppShell({ userId, userEmail }: AppShellProps) {
  const [view, setView] = useState<ViewId>('dashboard');

  return (
    <div className="app">
      <Sidebar view={view} setView={setView} userEmail={userEmail} />
      <main className="main">
        <Topbar view={view} />
        <div className="content" style={{ paddingBottom: 64 }}>
          {view === 'dashboard'   && <Dashboard setView={setView} />}
          {view === 'identity'    && <IdentityView />}
          {view === 'context'     && <ContextView />}
          {view === 'scopes'      && <ScopesView />}
          {view === 'connections' && <ConnectionsView />}
          {view === 'sync'        && <SyncView />}
          {view === 'audit'       && <AuditView />}
          {view === 'settings'    && <SettingsView />}
        </div>
      </main>
    </div>
  );
}
