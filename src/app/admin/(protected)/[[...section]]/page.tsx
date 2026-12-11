import { notFound } from 'next/navigation';
import { AdminAccessDenied, AdminShell } from '@/components/admin/AdminShell';
import { logout } from '@/app/admin/login/actions';
import { requireAdmin } from '@/lib/admin/auth';
import { ADMIN_SECTIONS, isAdminSection, type AdminSectionId } from '@/lib/admin/contracts';

export default async function ProtectedAdminPage({
  params,
}: {
  params: Promise<{ section?: string[] }>;
}) {
  try {
    await requireAdmin();
  } catch {
    return <AdminAccessDenied />;
  }

  const { section: requestedSection } = await params;
  let activeSection: AdminSectionId | null = null;

  if (requestedSection !== undefined) {
    if (requestedSection.length !== 1 || !isAdminSection(requestedSection[0])) notFound();
    activeSection = requestedSection[0];
  }

  const currentSection = activeSection
    ? ADMIN_SECTIONS.find((section) => section.id === activeSection)
    : null;
  const title = currentSection?.title ?? 'Ringkasan';
  const headingId = `admin-${activeSection ?? 'home'}-title`;

  return (
    <AdminShell activeSection={activeSection} logoutAction={logout}>
      <section aria-labelledby={headingId} className="max-w-3xl">
        <p className="text-sm font-semibold text-slate-500">Admin</p>
        <h2 id={headingId} className="mt-1 text-2xl font-semibold text-slate-950">
          {title}
        </h2>
        <p className="mt-3 text-slate-600">
          Shell admin terlindungi. Pengelolaan konten untuk bagian ini mengikuti slice Phase 3; belum
          ada konten atau aksi publik yang diubah di Phase 1.
        </p>
      </section>
    </AdminShell>
  );
}
