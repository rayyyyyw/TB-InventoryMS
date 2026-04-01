"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminLogoutAction } from "../actions";

type NavItem = {
  label: string;
  href: string;
  icon: ReactNode;
};

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/TB-admin/dashboard",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    label: "Inventory",
    href: "/TB-admin/inventory",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 7.5 12 3l8 4.5-8 4.5L4 7.5Z" />
        <path d="M4 12.5 12 17l8-4.5" />
        <path d="M4 17.5 12 22l8-4.5" />
      </svg>
    ),
  },
  {
    label: "Orders",
    href: "/TB-admin/orders",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M7 4h10l1 14H6L7 4Z" />
        <path d="M9 8a3 3 0 0 1 6 0" />
      </svg>
    ),
  },
  {
    label: "Suppliers",
    href: "/TB-admin/suppliers",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: "Reports",
    href: "/TB-admin/reports",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 19h16" />
        <path d="M7 16V9" />
        <path d="M12 16V5" />
        <path d="M17 16v-3" />
      </svg>
    ),
  },
  {
    label: "Users",
    href: "/TB-admin/users",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <path d="M20 8v6" />
        <path d="M23 11h-6" />
      </svg>
    ),
  },
  {
    label: "Settings",
    href: "/TB-admin/settings",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.56V21a2 2 0 0 1-4 0v-.09a1.7 1.7 0 0 0-1-1.56 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.56-1H3a2 2 0 0 1 0-4h.09a1.7 1.7 0 0 0 1.56-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1-1.56V3a2 2 0 0 1 4 0v.09a1.7 1.7 0 0 0 1 1.56h.01a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.56 1H21a2 2 0 0 1 0 4h-.09a1.7 1.7 0 0 0-1.56 1Z" />
      </svg>
    ),
  },
];

type AdminShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function AdminShell({ title, subtitle, children }: AdminShellProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const shellPaddingClass = useMemo(() => (collapsed ? "md:pl-28" : "md:pl-80"), [collapsed]);
  const sidebarWidthClass = useMemo(() => (collapsed ? "w-20" : "w-72"), [collapsed]);
  const topbarLeftClass = useMemo(() => (collapsed ? "md:left-28" : "md:left-80"), [collapsed]);

  return (
    <main className={`min-h-screen overflow-x-hidden bg-linear-to-b from-[#f4faf5] to-[#edf5ef] ${shellPaddingClass} transition-all duration-300`}>
      <aside className="fixed left-0 top-0 hidden h-screen p-4 md:flex">
        <div
          className={`flex h-full flex-col rounded-3xl border border-[#d8e8dc] bg-linear-to-b from-white to-[#f9fcfa] py-5 shadow-[0_10px_30px_rgba(23,51,36,0.06)] transition-all duration-300 ${collapsed ? "px-2" : "px-4"} ${sidebarWidthClass}`}
        >
        <div className={`flex items-start ${collapsed ? "mb-4 justify-center" : "mb-6"}`}>
          {collapsed ? (
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#d8e8dc] bg-[#f4f9f6] text-sm font-bold text-[#1f6b4c] shadow-sm">
              SP
            </div>
          ) : (
            <div className="max-w-40">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#886c22]">TB ADMIN</p>
              <h2 className="mt-1 text-xl font-bold text-[#173324]">StockPilot</h2>
              <p className="mt-1 text-xs text-[#6b7f72]">Inventory control center</p>
            </div>
          )}
        </div>

        <div className={`mb-3 px-2 text-[11px] font-semibold tracking-[0.18em] text-[#90a498] ${collapsed ? "hidden" : "block"}`}>
          NAVIGATION
        </div>
        <nav className={`space-y-2 ${collapsed ? "mt-2" : ""}`}>
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.label}
                className={`group relative flex items-center gap-3 text-sm transition-all duration-300 ${
                  active
                    ? "bg-[#eaf6ee] font-medium text-[#1f6b4c] shadow-[0_6px_14px_rgba(31,107,76,0.12)]"
                    : "text-[#466253] hover:bg-[#f4f9f6] hover:text-[#173324]"
                } ${
                  collapsed
                    ? "mx-auto h-11 w-11 justify-center rounded-2xl px-0 py-0"
                    : "rounded-xl px-3 py-2.5"
                }`}
                href={item.href}
                title={collapsed ? item.label : undefined}
              >
                <span
                  className={`absolute left-0 top-1/2 h-6 -translate-y-1/2 rounded-r-full bg-[#1f6b4c] transition-all duration-300 ${
                    collapsed
                      ? "hidden"
                      : active
                        ? "w-1 opacity-100"
                        : "w-0 opacity-0 group-hover:opacity-60"
                  }`}
                />
                {item.icon}
                <span className={`transition-all duration-300 ${collapsed ? "hidden" : "inline"}`}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div
          className={`mt-auto rounded-xl border border-[#ecd9ac] bg-linear-to-r from-[#fff9eb] to-[#fff5dd] p-4 transition-all duration-300 ${
            collapsed ? "hidden" : "block"
          }`}
        >
          <p className="text-sm font-semibold text-[#173324]">Need help?</p>
          <p className="mt-1 text-xs text-[#6b7f72]">Review activity logs and stock alerts daily for cleaner operations.</p>
        </div>
      </div>
      </aside>

      {mobileMenuOpen ? (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="fixed inset-0 z-40 bg-[#173324]/40 backdrop-blur-[2px] md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div
            className="fixed inset-y-0 left-0 z-50 flex w-[min(88vw,18rem)] min-h-0 flex-col border-r border-[#d8e8dc] bg-linear-to-b from-white to-[#f9fcfa] p-4 shadow-xl md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
          >
            <div className="mb-4 flex shrink-0 items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#886c22]">TB ADMIN</p>
                <p className="mt-1 text-lg font-bold text-[#173324]">StockPilot</p>
              </div>
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl border border-[#d8e8dc] p-2 text-[#466253]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto pb-2">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      active ? "bg-[#eaf6ee] text-[#1f6b4c]" : "text-[#466253] hover:bg-[#f4f9f6]"
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-auto shrink-0 border-t border-[#e8f0ea] pt-4">
              <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-[#90a498]">Account</p>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#b99335] bg-white px-3 py-3 text-center text-sm font-medium text-[#886c22] transition hover:bg-[#fff8e8]"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                Notifications
              </button>
              <form action={adminLogoutAction} className="mt-2">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1f6b4c] px-3 py-3 text-sm font-semibold text-white transition hover:bg-[#16553b]"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  Log out
                </button>
              </form>
            </div>
          </div>
        </>
      ) : null}

      <section className="w-full min-w-0">
        <header
          className={`fixed left-0 right-0 top-0 z-30 border-b border-[#d8e8dc] bg-white/95 shadow-sm backdrop-blur transition-all duration-300 md:right-4 md:top-4 md:rounded-3xl md:border md:border-[#d8e8dc] md:bg-white md:shadow-md ${topbarLeftClass}`}
        >
          <div className="flex flex-col gap-3 px-3 py-3 md:flex-row md:items-center md:justify-between md:gap-4 md:px-6 md:py-4">
            <div className="flex min-w-0 flex-1 items-start gap-2 md:items-center md:gap-3">
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex shrink-0 rounded-xl border border-[#d8e8dc] p-2 text-[#466253] transition hover:bg-[#f4f9f6] md:hidden"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <button
                type="button"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                aria-expanded={!collapsed}
                onClick={() => setCollapsed((prev) => !prev)}
                className="hidden shrink-0 rounded-xl border border-[#d8e8dc] p-2 text-[#466253] transition duration-300 hover:border-[#bfd9ca] hover:bg-[#f4f9f6] hover:text-[#173324] md:inline-flex"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d={collapsed ? "m9 6 6 6-6 6" : "m15 6-6 6 6 6"} />
                </svg>
              </button>
              <div className="min-w-0 flex-1">
                <h1 className="text-lg font-bold leading-tight text-[#173324] md:text-2xl">{title}</h1>
                <p className="mt-0.5 line-clamp-2 text-xs text-[#5d7869] md:line-clamp-none md:text-sm">{subtitle}</p>
              </div>
            </div>
            <div className="hidden w-full gap-2 md:flex md:w-auto md:flex-none md:shrink-0">
              <button
                type="button"
                className="rounded-lg border border-[#b99335] px-4 py-2 text-sm font-medium text-[#886c22] transition hover:bg-[#fff5da]"
              >
                Notifications
              </button>
              <form action={adminLogoutAction}>
                <button
                  type="submit"
                  className="rounded-lg bg-[#1f6b4c] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#16553b]"
                >
                  Log Out
                </button>
              </form>
            </div>
          </div>
        </header>

        <div className="px-3 pb-8 pt-28 md:p-6 md:pt-32">
          <div className="rounded-2xl border border-[#dceae0] bg-[#f6fbf7] p-3 sm:rounded-3xl sm:p-4 md:p-4">
            {children}
          </div>
        </div>
      </section>
    </main>
  );
}
