import { adminLoginAction } from "./actions";

type AdminLoginPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

export default async function AdminLoginPage({ searchParams }: AdminLoginPageProps) {
  const params = await searchParams;

  const hasError = params.error === "invalid";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f6fbf7] px-6">
      <section className="w-full max-w-md rounded-2xl border border-[#d8e8dc] bg-white p-8 shadow-sm">
        <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-[#886c22]">
          TB ADMIN
        </p>
        <h1 className="mb-2 text-3xl font-bold text-[#173324]">Admin Login</h1>
        <p className="mb-6 text-sm text-[#5d7869]">
          Sign in to access the inventory admin dashboard.
        </p>

        {hasError ? (
          <p className="mb-4 rounded-lg border border-[#f2d7d7] bg-[#fff6f6] px-3 py-2 text-sm text-[#8f3b3b]">
            Invalid admin credentials. Please try again.
          </p>
        ) : null}

        <form action={adminLoginAction} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-[#294738]" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              className="w-full rounded-lg border border-[#d8e8dc] bg-white px-3 py-2 text-[#173324] outline-none transition focus:border-[#b99335] focus:ring-2 focus:ring-[#eadcb5]"
              placeholder="Enter admin username"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#294738]" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full rounded-lg border border-[#d8e8dc] bg-white px-3 py-2 text-[#173324] outline-none transition focus:border-[#b99335] focus:ring-2 focus:ring-[#eadcb5]"
              placeholder="Enter admin password"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[#1f6b4c] px-4 py-2.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-[#16553b]"
          >
            Log In
          </button>
        </form>
      </section>
    </main>
  );
}
