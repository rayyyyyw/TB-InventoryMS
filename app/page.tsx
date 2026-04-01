const features = [
  {
    title: "Real-Time Stock Visibility",
    description:
      "Track incoming, outgoing, and reserved inventory instantly across warehouses and sales channels.",
  },
  {
    title: "Purchase & Supplier Control",
    description:
      "Manage suppliers, purchase orders, and receiving workflows in one organized workspace.",
  },
  {
    title: "Automated Reorder Alerts",
    description:
      "Set minimum thresholds and receive proactive alerts before fast-moving items run out.",
  },
  {
    title: "Batch & SKU Accuracy",
    description:
      "Use standardized SKU flows and batch-level tracking to reduce fulfillment mistakes.",
  },
];

const steps = [
  "Connect your products, warehouses, and suppliers",
  "Define stock rules, reorder points, and approval roles",
  "Monitor live dashboards and optimize inventory flow",
];

const testimonials = [
  {
    name: "Ana Lopez",
    role: "Operations Manager, NorthGrid",
    quote:
      "We cut stockouts by 38% in one quarter and finally trust our inventory numbers every day.",
  },
  {
    name: "Marco Reyes",
    role: "Owner, Golden Cart Retail",
    quote:
      "Purchase planning is now clean and predictable. Our team spends less time reconciling errors.",
  },
  {
    name: "J. Nakamura",
    role: "Warehouse Lead, TeraSupply",
    quote:
      "The interface is clear, fast, and practical. New staff can learn workflows in under a day.",
  },
];

const faqs = [
  {
    q: "Is this suitable for multiple warehouse locations?",
    a: "Yes. You can monitor stock levels and transfers across multiple locations from a single dashboard.",
  },
  {
    q: "Can we control staff permissions?",
    a: "Yes. Assign role-based access for purchasing, stock receiving, adjustments, and reporting.",
  },
  {
    q: "Do you support low-stock and reorder automation?",
    a: "Yes. Configure item-specific thresholds and receive alerts before inventory disruptions occur.",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#f7fbf7] text-[#173324]">
      <div className="mx-auto max-w-6xl px-6 py-8 md:px-10 lg:px-12">
        <header className="sticky top-4 z-20 mb-10 rounded-2xl border border-[#d8e8dc] bg-white/95 px-5 py-4 shadow-sm backdrop-blur">
          <div className="flex items-center justify-between">
            <div className="text-lg font-semibold tracking-wide">
              Stock<span className="text-[#b99335]">Pilot</span>
            </div>
            <nav className="hidden gap-6 text-sm text-[#4b6557] md:flex">
              <a href="#features" className="transition hover:text-[#b99335]">
                Features
              </a>
              <a href="#workflow" className="transition hover:text-[#b99335]">
                Workflow
              </a>
              <a href="#pricing" className="transition hover:text-[#b99335]">
                Pricing
              </a>
              <a href="#faq" className="transition hover:text-[#b99335]">
                FAQ
              </a>
            </nav>
            <button className="rounded-lg border border-[#b99335] px-4 py-2 text-sm font-medium text-[#886c22] transition hover:bg-[#b99335] hover:text-white">
              Book Demo
            </button>
          </div>
        </header>

        <section className="mb-16 grid items-center gap-10 rounded-3xl border border-[#d8e8dc] bg-white p-8 shadow-sm md:grid-cols-2 md:p-12">
          <div>
            <p className="mb-3 inline-block rounded-full border border-[#d6c18a] bg-[#fffaf0] px-3 py-1 text-xs tracking-wider text-[#886c22]">
              INVENTORY MANAGEMENT PLATFORM
            </p>
            <h1 className="mb-4 text-4xl font-bold leading-tight md:text-5xl">
              Control inventory with confidence and precision.
            </h1>
            <p className="mb-8 max-w-xl text-[#547062]">
              A clean, enterprise-ready system for stock tracking, supplier coordination,
              and demand planning. Built for teams that need speed, accuracy, and operational clarity.
            </p>
            <div className="flex flex-wrap gap-3">
              <button className="rounded-lg bg-[#1f6b4c] px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#16553b] hover:shadow-[0_8px_20px_rgba(31,107,76,0.25)]">
                Start Free Trial
              </button>
              <button className="rounded-lg border border-[#b99335] px-5 py-3 text-sm font-semibold text-[#886c22] transition duration-300 hover:-translate-y-0.5 hover:bg-[#fff6dd] hover:shadow-[0_8px_20px_rgba(185,147,53,0.2)]">
                View Live Dashboard
              </button>
            </div>
          </div>
          <div className="rounded-2xl border border-[#d8e8dc] bg-[#fbfefc] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#b7d8c2] hover:shadow-[0_14px_30px_rgba(23,51,36,0.08)]">
            <div className="mb-4 flex items-center justify-between border-b border-[#d8e8dc] pb-3 text-sm text-[#5d7869]">
              <span>Inventory Snapshot</span>
              <span className="rounded bg-[#e9f7ee] px-2 py-1 text-xs text-[#1f6b4c]">
                Live
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-[#dbe9df] bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#b7d8c2] hover:shadow-sm">
                <p className="text-xs text-[#6e877a]">Total SKUs</p>
                <p className="mt-1 text-2xl font-semibold text-[#173324]">4,270</p>
              </div>
              <div className="rounded-lg border border-[#dbe9df] bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#d6c18a] hover:shadow-sm">
                <p className="text-xs text-[#6e877a]">Low Stock Items</p>
                <p className="mt-1 text-2xl font-semibold text-[#b99335]">36</p>
              </div>
              <div className="rounded-lg border border-[#dbe9df] bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#b7d8c2] hover:shadow-sm">
                <p className="text-xs text-[#6e877a]">Orders Today</p>
                <p className="mt-1 text-2xl font-semibold text-[#173324]">182</p>
              </div>
              <div className="rounded-lg border border-[#dbe9df] bg-white p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#b7d8c2] hover:shadow-sm">
                <p className="text-xs text-[#6e877a]">Fulfillment Rate</p>
                <p className="mt-1 text-2xl font-semibold text-[#1f6b4c]">98.4%</p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mb-16">
          <h2 className="mb-6 text-center text-3xl font-semibold">Core Capabilities</h2>
          <div className="grid gap-4 md:grid-cols-2">
            {features.map((item) => (
              <article
                key={item.title}
                className="group rounded-xl border border-[#d8e8dc] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#b99335] hover:shadow-[0_14px_28px_rgba(23,51,36,0.08)]"
              >
                <h3 className="mb-2 text-lg font-semibold text-[#173324] transition group-hover:text-[#1f6b4c]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5d7869]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="workflow" className="mb-16 rounded-2xl border border-[#d8e8dc] bg-[#f2f8f3] p-8">
          <h2 className="mb-6 text-3xl font-semibold">How It Works</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <div
                key={step}
                className="group rounded-xl border border-[#d8e8dc] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#b99335] hover:shadow-[0_14px_28px_rgba(23,51,36,0.08)]"
              >
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#b99335] text-sm font-bold text-white transition group-hover:bg-[#1f6b4c]">
                  {index + 1}
                </div>
                <p className="text-sm text-[#5d7869]">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="mb-16">
          <h2 className="mb-6 text-center text-3xl font-semibold">Simple Pricing</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-[#d8e8dc] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#b7d8c2] hover:shadow-[0_14px_28px_rgba(23,51,36,0.08)]">
              <p className="mb-2 text-sm text-[#6e877a]">Starter</p>
              <p className="mb-4 text-3xl font-bold">$29</p>
              <p className="text-sm text-[#5d7869]">For small teams getting started with inventory control.</p>
            </div>
            <div className="rounded-xl border border-[#b99335] bg-[#fffaf0] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(185,147,53,0.18)]">
              <p className="mb-2 text-sm text-[#886c22]">Growth</p>
              <p className="mb-4 text-3xl font-bold text-[#173324]">$79</p>
              <p className="text-sm text-[#5d7869]">Best for scaling operations with advanced forecasting and analytics.</p>
            </div>
            <div className="rounded-xl border border-[#d8e8dc] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#b7d8c2] hover:shadow-[0_14px_28px_rgba(23,51,36,0.08)]">
              <p className="mb-2 text-sm text-[#6e877a]">Enterprise</p>
              <p className="mb-4 text-3xl font-bold">Custom</p>
              <p className="text-sm text-[#5d7869]">Tailored implementation, onboarding, and dedicated support.</p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="mb-6 text-center text-3xl font-semibold">Trusted by Operations Teams</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((item) => (
              <blockquote
                key={item.name}
                className="rounded-xl border border-[#d8e8dc] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#b99335] hover:shadow-[0_14px_28px_rgba(23,51,36,0.08)]"
              >
                <p className="mb-4 text-sm text-[#5d7869]">"{item.quote}"</p>
                <footer className="text-sm">
                  <p className="font-semibold text-[#173324]">{item.name}</p>
                  <p className="text-[#6e877a]">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="faq" className="mb-16">
          <h2 className="mb-6 text-center text-3xl font-semibold">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((item) => (
              <div className="rounded-xl border border-[#d8e8dc] bg-white p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#b99335] hover:shadow-[0_10px_24px_rgba(23,51,36,0.06)]" key={item.q}>
                <h3 className="mb-2 font-medium text-[#173324]">{item.q}</h3>
                <p className="text-sm text-[#5d7869]">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-2xl border border-[#b99335] bg-[#fff8e8] p-8 text-center shadow-sm transition duration-300 hover:shadow-[0_16px_32px_rgba(185,147,53,0.16)]">
          <h2 className="mb-3 text-3xl font-bold text-[#173324]">Ready to modernize your inventory operations?</h2>
          <p className="mx-auto mb-6 max-w-2xl text-[#5d7869]">
            Launch with a reliable system that gives your team better visibility, faster decisions, and fewer stock disruptions.
          </p>
          <button className="rounded-lg bg-[#1f6b4c] px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#16553b] hover:shadow-[0_8px_20px_rgba(31,107,76,0.25)]">
            Schedule a Strategy Call
          </button>
        </section>

        <footer className="border-t border-[#d8e8dc] py-6 text-sm text-[#6e877a]">
          <div className="flex flex-col justify-between gap-2 md:flex-row">
            <p>© {new Date().getFullYear()} StockPilot. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#b99335]">
                Privacy
              </a>
              <a href="#" className="hover:text-[#b99335]">
                Terms
              </a>
              <a href="#" className="hover:text-[#b99335]">
                Contact
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}