import AdminShell from "../_components/admin-shell";
import { requireAdminAuth } from "@/lib/admin-route-guards";

export default async function UsersPage() {
  await requireAdminAuth();

  return (
    <AdminShell
      title="Users"
      subtitle="Manage staff accounts, roles, and access policies."
    >
      <section className="rounded-xl border border-[#d8e8dc] bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[#173324]">Users Module</h2>
        <p className="mt-2 text-sm text-[#5d7869]">
          This admin-only section is ready for user provisioning and role management.
        </p>
      </section>
    </AdminShell>
  );
}
