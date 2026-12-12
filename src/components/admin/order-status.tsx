"use client";

import { useTransition } from "react";
import { STATUS } from "./ui";

export function OrderStatus({ value, action }: { value: string; action: (s: string) => Promise<void> }) {
  const [pending, start] = useTransition();
  return (
    <select
      defaultValue={value}
      disabled={pending}
      onChange={(e) => {
        const v = e.target.value;
        start(() => action(v));
      }}
      className={`rounded-full border-0 px-3 py-1.5 text-[14px] ${STATUS[value]?.cls}`}
    >
      {Object.entries(STATUS).map(([k, v]) => (
        <option key={k} value={k}>{v.label}</option>
      ))}
    </select>
  );
}
