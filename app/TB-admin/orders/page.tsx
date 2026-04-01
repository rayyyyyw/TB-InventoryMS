import AdminShell from "../_components/admin-shell";
import { requireAdminAuth } from "@/lib/admin-route-guards";

export default async function OrdersPage() {
  await requireAdminAuth();

  return (
    <AdminShell
      title="Orders"
      subtitle="Track order status, fulfillment flow, and dispatch updates."
    >
      <section className="rounded-xl border border-[#d8e8dc] bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[#173324]">Orders Module</h2>
        <p className="mt-2 text-sm text-[#5d7869]">
          This section is ready for order queues, statuses, and fulfillment tools.
        </p>
      </section>
    </AdminShell>
  );
}
