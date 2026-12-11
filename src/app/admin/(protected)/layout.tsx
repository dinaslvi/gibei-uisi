import type { ReactNode } from 'react';
import { AdminAccessDenied } from '@/components/admin/AdminShell';
import { requireAdmin } from '@/lib/admin/auth';

export default async function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  try {
    await requireAdmin();
  } catch {
    return <AdminAccessDenied />;
  }
  return children;
}
