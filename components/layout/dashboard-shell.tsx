"use client";

import { MobileMenuProvider, useMobileMenu } from "./mobile-menu-context";
import { Sidebar } from "./sidebar";
import { Header } from "./header";

function DashboardShellInner({ children }: { children: React.ReactNode }) {
  const { open, setOpen } = useMobileMenu();

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar: always visible from md up */}
      <div className="hidden md:block">
        <Sidebar onNavigate={() => setOpen(false)} />
      </div>

      {/* Mobile sidebar: overlay when open */}
      {open && (
        <>
          <div
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="fixed inset-y-0 left-0 z-50 w-64 animate-in slide-in-from-left-4 duration-200 md:hidden">
            <Sidebar onNavigate={() => setOpen(false)} />
          </div>
        </>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMenuClick={() => setOpen(true)} />
        <main className="gradient-subtle flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <MobileMenuProvider>
      <DashboardShellInner>{children}</DashboardShellInner>
    </MobileMenuProvider>
  );
}
