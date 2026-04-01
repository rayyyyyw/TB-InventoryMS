import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "./admin-auth";

export async function requireAdminAuth() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    redirect("/TB-admin");
  }
}
