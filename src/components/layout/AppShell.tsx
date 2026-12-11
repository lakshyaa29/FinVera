'use client';

import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { MobileNav } from './MobileNav';
import { useUserState } from '../../context/UserStateContext';

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { isLoaded, syncStatus, retrySync } = useUserState();
  if (!isLoaded) return <div role="status" className="min-h-screen grid place-items-center bg-[var(--bg)] text-[var(--muted)]">Loading your learning space…</div>;
  return (
    <div className="app-shell flex h-screen w-full overflow-hidden bg-[var(--bg)] text-[var(--ink)]">
      <a className="skip-link" href="#app-main">Skip to content</a>
      {/* Desktop Navigation Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <Header />
        {syncStatus === 'error' && <div role="status" className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 bg-amber-50 text-amber-950 border-b border-amber-200 text-sm">
          <span>Your latest changes are saved on this device. They could not sync to your account.</span>
          <button className="font-semibold underline underline-offset-4" onClick={retrySync}>Retry saving</button>
        </div>}
        <main id="app-main" tabIndex={-1} className="app-content flex-1 overflow-y-auto pb-28 lg:pb-14 px-5 sm:px-8 lg:px-10 py-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
        {/* Mobile Navigation Bottom Bar */}
        <MobileNav />
      </div>
    </div>
  );
}
