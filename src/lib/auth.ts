import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySession } from "./session";

export async function isAdmin(): Promise<boolean> {
  if (process.env.STATIC_EXPORT === "1") return false; // static site: no admin, no cookies
  return verifySession((await cookies()).get(SESSION_COOKIE)?.value);
}

/** For server actions and admin pages: stop unless an admin is signed in. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
