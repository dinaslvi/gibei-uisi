import type { ReactNode } from 'react';
import Link from 'next/link';
import { ADMIN_SECTIONS, type AdminSectionId } from '@/lib/admin/contracts';

interface AdminShellProps {
  activeSection: AdminSectionId | null;
  children: ReactNode;
  logoutAction: () => Promise<void>;
}

export function AdminAccessDenied() {
  return (
    <main id="admin-main" className="mx-auto max-w-lg px-4 py-12">
      <h1 className="text-2xl font-semibold text-slate-950">Akses ditolak</h1>
      <p className="mt-3 text-slate-600">Admin access denied.</p>
      <Link
        href="/admin/login"
        className="mt-6 inline-block rounded-md border border-slate-300 px-4 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
      >
        Kembali ke login
      </Link>
    </main>
  );
}

export function AdminShell({ activeSection, children, logoutAction }: AdminShellProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-slate-900"
      >
        Langsung ke konten admin
      </a>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">GIBEI UISI</p>
            <h1 className="text-lg font-semibold text-slate-950">Admin Dashboard</h1>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <nav aria-label="Menu admin" className="flex flex-wrap gap-2">
              {ADMIN_SECTIONS.map((section) => {
                const current = activeSection === section.id;
                return (
                  <Link
                    key={section.id}
                    href={section.href}
                    aria-current={current ? 'page' : undefined}
                    className={`rounded-md px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                      current ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {section.label}
                  </Link>
                );
              })}
            </nav>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Keluar
              </button>
            </form>
          </div>
        </div>
      </header>
      <main id="admin-main" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {children}
      </main>
    </div>
  );
}
