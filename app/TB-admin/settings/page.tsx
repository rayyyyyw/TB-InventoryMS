import AdminShell from "../_components/admin-shell";
import { requireAdminAuth } from "@/lib/admin-route-guards";

export default async function SettingsPage() {
  await requireAdminAuth();

  return (
    <AdminShell
      title="Settings"
      subtitle="Configure system rules, preferences, and account security."
    >
      <section className="rounded-xl border border-[#d8e8dc] bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[#173324]">Settings Module</h2>
        <p className="mt-2 text-sm text-[#5d7869]">
          This admin-only section is ready for business settings and policy controls.
        </p>
      </section>
    </AdminShell>
  );
}
