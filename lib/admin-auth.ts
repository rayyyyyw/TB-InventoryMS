import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "tb_admin_session";
const ADMIN_SESSION_VALUE = "authenticated";

const ONE_DAY_SECONDS = 60 * 60 * 24;

export function isValidAdminCredentials(username: string, password: string) {
  const adminUser = process.env.TB_ADMIN_USER ?? "admin";
  const adminPass = process.env.TB_ADMIN_PASS ?? "admin123";

  return username === adminUser && password === adminPass;
}

export async function createAdminSession() {
  const cookieStore = await cookies();

  cookieStore.set(ADMIN_SESSION_COOKIE, ADMIN_SESSION_VALUE, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/TB-admin",
    maxAge: ONE_DAY_SECONDS,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/TB-admin",
    maxAge: 0,
  });
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const session = cookieStore.get(ADMIN_SESSION_COOKIE);
  return session?.value === ADMIN_SESSION_VALUE;
}
