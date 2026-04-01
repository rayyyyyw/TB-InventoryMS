import AdminShell from "../_components/admin-shell";
import { requireAdminAuth } from "@/lib/admin-route-guards";

export default async function AdminDashboardPage() {
  await requireAdminAuth();

  return (
    <AdminShell
      title="Inventory Dashboard"
      subtitle="Welcome back, Admin. Here's your live operations summary."
    >
      <section className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl border border-[#d8e8dc] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#b7d8c2] hover:shadow-[0_12px_24px_rgba(23,51,36,0.08)]">
          <p className="text-sm text-[#5d7869]">Total Products</p>
          <p className="mt-2 text-3xl font-bold text-[#173324]">4,270</p>
        </article>
        <article className="rounded-2xl border border-[#d8e8dc] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#d6c18a] hover:shadow-[0_12px_24px_rgba(185,147,53,0.14)]">
          <p className="text-sm text-[#5d7869]">Low Stock Alerts</p>
          <p className="mt-2 text-3xl font-bold text-[#b99335]">36</p>
        </article>
        <article className="rounded-2xl border border-[#d8e8dc] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#b7d8c2] hover:shadow-[0_12px_24px_rgba(23,51,36,0.08)]">
          <p className="text-sm text-[#5d7869]">Fulfillment Rate</p>
          <p className="mt-2 text-3xl font-bold text-[#1f6b4c]">98.4%</p>
        </article>
        <article className="rounded-2xl border border-[#d8e8dc] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#b7d8c2] hover:shadow-[0_12px_24px_rgba(23,51,36,0.08)]">
          <p className="text-sm text-[#5d7869]">Pending Purchase Orders</p>
          <p className="mt-2 text-3xl font-bold text-[#173324]">12</p>
        </article>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-[#d8e8dc] bg-white p-5 shadow-sm lg:col-span-2">
          <h2 className="text-lg font-semibold text-[#173324]">Recent Inventory Activity</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-xl bg-[#f6faf7] px-3 py-2">
              <p className="text-[#365545]">Warehouse A stock sync completed</p>
              <span className="text-[#6b7f72]">2 min ago</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#f6faf7] px-3 py-2">
              <p className="text-[#365545]">48 units received from Prime Supplier</p>
              <span className="text-[#6b7f72]">11 min ago</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#f6faf7] px-3 py-2">
              <p className="text-[#365545]">Low stock warning triggered for SKU-941</p>
              <span className="text-[#6b7f72]">29 min ago</span>
            </div>
          </div>
        </article>

        <article className="rounded-2xl border border-[#b99335] bg-[#fff8e8] p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-[#173324]">Quick Actions</h2>
          <div className="mt-4 grid gap-2">
            <button className="rounded-xl bg-[#1f6b4c] px-3 py-2 text-sm font-medium text-white transition hover:bg-[#16553b]">
              Add New Product
            </button>
            <button className="rounded-xl border border-[#b99335] px-3 py-2 text-sm font-medium text-[#886c22] transition hover:bg-[#fff1ca]">
              Create Purchase Order
            </button>
            <button className="rounded-xl border border-[#b99335] px-3 py-2 text-sm font-medium text-[#886c22] transition hover:bg-[#fff1ca]">
              Export Inventory Report
            </button>
          </div>
        </article>
      </section>
    </AdminShell>
  );
}
