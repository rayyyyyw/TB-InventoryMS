"use client";

import { useMemo, useState } from "react";
import type { InventoryRow, InventoryStatus } from "./data";

type Props = {
  items: InventoryRow[];
};

const statusStyles: Record<InventoryStatus, string> = {
  ok: "bg-[#e9f7ee] text-[#1f6b4c] ring-1 ring-[#b7d8c2]",
  low: "bg-[#fff8e8] text-[#886c22] ring-1 ring-[#e6cf9a]",
  out: "bg-[#fff0f0] text-[#a33] ring-1 ring-[#f0c4c4]",
};

const statusLabel: Record<InventoryStatus, string> = {
  ok: "In stock",
  low: "Low stock",
  out: "Out of stock",
};

export function InventoryTable({ items }: Props) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<InventoryStatus | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((row) => {
      const matchesQuery =
        !q ||
        row.sku.toLowerCase().includes(q) ||
        row.name.toLowerCase().includes(q) ||
        row.category.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "all" || row.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [items, query, statusFilter]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="relative max-w-md flex-1">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#90a498]">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3-3" />
            </svg>
          </span>
          <input
            type="search"
            placeholder="Search SKU, name, or category…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-xl border border-[#d8e8dc] bg-white py-2.5 pl-10 pr-4 text-sm text-[#173324] outline-none transition placeholder:text-[#90a498] focus:border-[#b99335] focus:ring-2 focus:ring-[#eadcb5]"
          />
        </div>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
          <label className="sr-only" htmlFor="inv-status">
            Filter by status
          </label>
          <select
            id="inv-status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as InventoryStatus | "all")}
            className="min-h-[44px] w-full rounded-xl border border-[#d8e8dc] bg-white px-3 py-2.5 text-sm text-[#173324] outline-none transition focus:border-[#b99335] focus:ring-2 focus:ring-[#eadcb5] sm:w-auto"
          >
            <option value="all">All statuses</option>
            <option value="ok">In stock</option>
            <option value="low">Low stock</option>
            <option value="out">Out of stock</option>
          </select>
          <div className="flex w-full gap-2 sm:w-auto">
            <button
              type="button"
              className="min-h-[44px] flex-1 rounded-xl border border-[#b99335] bg-white px-4 py-2.5 text-sm font-medium text-[#886c22] transition hover:bg-[#fff8e8] sm:flex-none"
            >
              Export CSV
            </button>
            <button
              type="button"
              className="min-h-[44px] flex-1 rounded-xl bg-[#1f6b4c] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#16553b] sm:flex-none"
            >
              Add product
            </button>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#d8e8dc] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#e8f0ea] bg-[#f9fcfa] text-[11px] font-semibold uppercase tracking-wider text-[#6e877a]">
                <th className="px-4 py-3">SKU</th>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3 text-right">On hand</th>
                <th className="px-4 py-3 text-right">Reorder at</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eef4f0]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-[#6e877a]">
                    No products match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((row) => (
                  <tr key={row.sku} className="transition hover:bg-[#fafdfb]">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-[13px] font-medium text-[#1f6b4c]">
                      {row.sku}
                    </td>
                    <td className="max-w-[220px] px-4 py-3 font-medium text-[#173324]">{row.name}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-[#5d7869]">{row.category}</td>
                    <td className="max-w-[180px] px-4 py-3 text-[#5d7869]">{row.location}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-[#173324]">{row.onHand}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-right tabular-nums text-[#6e877a]">{row.reorderAt}</td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[row.status]}`}>
                        {statusLabel[row.status]}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-[#90a498]">
        Showing {filtered.length} of {items.length} products. Connect your database to sync live stock.
      </p>
    </div>
  );
}
