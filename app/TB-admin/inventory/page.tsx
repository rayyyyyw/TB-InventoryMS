import AdminShell from "../_components/admin-shell";
import { requireAdminAuth } from "@/lib/admin-route-guards";
import { sampleInventory } from "./data";
import { InventoryTable } from "./inventory-table";

export default async function InventoryPage() {
  await requireAdminAuth();

  const totalSkus = sampleInventory.length;
  const lowOrOut = sampleInventory.filter((r) => r.status !== "ok").length;
  const totalUnits = sampleInventory.reduce((sum, r) => sum + r.onHand, 0);
  const categories = new Set(sampleInventory.map((r) => r.category)).size;

  return (
    <AdminShell
      title="Inventory"
      subtitle="Manage stock levels, categories, and product availability."
    >
      <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article className="rounded-2xl border border-[#d8e8dc] bg-white p-5 shadow-sm">
          <p className="text-sm text-[#5d7869]">Total SKUs</p>
          <p className="mt-2 text-3xl font-bold text-[#173324]">{totalSkus}</p>
        </article>
        <article className="rounded-2xl border border-[#d8e8dc] bg-white p-5 shadow-sm">
          <p className="text-sm text-[#5d7869]">Needs attention</p>
          <p className="mt-2 text-3xl font-bold text-[#b99335]">{lowOrOut}</p>
          <p className="mt-1 text-xs text-[#90a498]">Low or out of stock</p>
        </article>
        <article className="rounded-2xl border border-[#d8e8dc] bg-white p-5 shadow-sm">
          <p className="text-sm text-[#5d7869]">Units on hand</p>
          <p className="mt-2 text-3xl font-bold text-[#1f6b4c]">{totalUnits.toLocaleString()}</p>
        </article>
        <article className="rounded-2xl border border-[#d8e8dc] bg-white p-5 shadow-sm">
          <p className="text-sm text-[#5d7869]">Categories</p>
          <p className="mt-2 text-3xl font-bold text-[#173324]">{categories}</p>
        </article>
      </section>

      <section className="rounded-2xl border border-[#d8e8dc] bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#173324]">Product catalog</h2>
            <p className="text-sm text-[#5d7869]">Search, filter, and review stock across locations.</p>
          </div>
        </div>
        <InventoryTable items={sampleInventory} />
      </section>
    </AdminShell>
  );
}
