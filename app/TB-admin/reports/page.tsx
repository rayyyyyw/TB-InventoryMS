import AdminShell from "../_components/admin-shell";
import { requireAdminAuth } from "@/lib/admin-route-guards";

export default async function ReportsPage() {
  await requireAdminAuth();

  return (
    <AdminShell
      title="Reports"
      subtitle="Monitor KPIs, trends, and operational performance."
    >
      <section className="rounded-xl border border-[#d8e8dc] bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[#173324]">Reports Module</h2>
        <p className="mt-2 text-sm text-[#5d7869]">
          This section is ready for analytics cards, exports, and custom date filters.
        </p>
      </section>
    </AdminShell>
  );
}
