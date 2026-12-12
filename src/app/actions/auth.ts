"use server";

import { timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, sessionCookie, signSession } from "@/lib/session";

function same(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export type LoginState = { error: string; username: string } | null;

export async function login(_: LoginState, form: FormData): Promise<LoginState> {
  const user = String(form.get("username") ?? "").trim();
  const pass = String(form.get("password") ?? "");
  const okUser = same(user, process.env.ADMIN_USERNAME ?? "admin");
  const okPass = same(pass, process.env.ADMIN_PASSWORD ?? "admin");
  if (!okUser || !okPass) return { error: "اسم المستخدم أو كلمة السر غلط", username: user };
  (await cookies()).set(sessionCookie(await signSession(user)));
  const next = String(form.get("next") ?? "");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}
