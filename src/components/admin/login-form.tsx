"use client";

import { useActionState } from "react";
import { login } from "@/app/actions/auth";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="next" value={next} />
      <label className="flex flex-col gap-1 text-[14px]">
        اسم المستخدم
        <input name="username" required defaultValue={state?.username} key={state ? "again" : "first"} className="field" autoComplete="username" dir="ltr" />
      </label>
      <label className="flex flex-col gap-1 text-[14px]">
        كلمة السر
        <input name="password" type="password" required className="field" autoComplete="current-password" dir="ltr" />
      </label>
      {state && <p className="text-[14px] text-danger" role="alert">{state.error}</p>}
      <button className="btn btn-primary mt-2 justify-center" disabled={pending}>{pending ? "…" : "دخول"}</button>
    </form>
  );
}
