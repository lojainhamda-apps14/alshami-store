import Link from "next/link";
import { Pencil } from "lucide-react";

/** Small "edit" pill shown on the live site to signed-in admins, linking to the matching admin form. */
export function EditLink({ href, label = "تعديل القسم", className = "" }: { href: string; label?: string; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[13px] font-bold text-white shadow-lg hover:bg-wine ${className}`}
    >
      <Pencil className="h-3.5 w-3.5" /> {label}
    </Link>
  );
}

/** Wraps a home section so admins see an edit button on its corner. */
export function Editable({ admin, href, children }: { admin: boolean; href: string; children: React.ReactNode }) {
  if (!admin) return <>{children}</>;
  return (
    <div className="relative outline-dashed outline-2 -outline-offset-2 outline-transparent transition-[outline-color] hover:outline-wine/40">
      <EditLink href={href} className="absolute end-4 top-4 z-20" />
      {children}
    </div>
  );
}
