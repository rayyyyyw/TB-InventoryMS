"use server";

import { redirect } from "next/navigation";
import {
  clearAdminSession,
  createAdminSession,
  isValidAdminCredentials,
} from "@/lib/admin-auth";

export async function adminLoginAction(formData: FormData) {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!username || !password || !isValidAdminCredentials(username, password)) {
    redirect("/TB-admin?error=invalid");
  }

  await createAdminSession();
  redirect("/TB-admin/dashboard");
}

export async function adminLogoutAction() {
  await clearAdminSession();
  redirect("/");
}
