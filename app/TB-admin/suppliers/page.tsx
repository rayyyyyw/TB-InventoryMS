import AdminShell from "../_components/admin-shell";
import { requireAdminAuth } from "@/lib/admin-route-guards";

export default async function SuppliersPage() {
  await requireAdminAuth();

  return (
    <AdminShell
      title="Suppliers"
      subtitle="Organize suppliers, purchase terms, and lead times."
    >
      <section className="rounded-xl border border-[#d8e8dc] bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[#173324]">Suppliers Module</h2>
        <p className="mt-2 text-sm text-[#5d7869]">
          This section is ready for supplier profiles and purchasing workflows.
        </p>
      </section>
    </AdminShell>
  );
}
