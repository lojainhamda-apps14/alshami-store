// Builds the storefront as a static site in ./out (for GitHub Pages).
// The admin panel and server actions can't exist on a static site, so the build runs in a
// temporary copy of the project without them. The real project files are never touched.
import { execSync } from "node:child_process";
import { cpSync, mkdtempSync, rmSync, symlinkSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const root = process.cwd();
const SKIP = new Set(["node_modules", ".next", "out", ".git", ".static-stash"]);
const LEAVE_OUT = ["src/app/admin", "src/app/actions", "src/components/admin", "src/middleware.ts"].map((p) => path.join(root, p));

const tmp = mkdtempSync(path.join(os.tmpdir(), "alshami-static-"));
try {
  cpSync(root, tmp, {
    recursive: true,
    filter: (src) => {
      const rel = path.relative(root, src);
      if (!rel) return true;
      if (SKIP.has(rel.split(path.sep)[0])) return false;
      return !LEAVE_OUT.some((p) => src === p || src.startsWith(p + path.sep));
    },
  });
  symlinkSync(path.join(root, "node_modules"), path.join(tmp, "node_modules"), "junction");
  execSync("npx next build", {
    cwd: tmp,
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "1", NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH ?? "" },
  });
  rmSync(path.join(root, "out"), { recursive: true, force: true });
  cpSync(path.join(tmp, "out"), path.join(root, "out"), { recursive: true });
  console.log("static site written to ./out");
} finally {
  rmSync(path.join(tmp, "node_modules"), { force: true }); // remove the link only
  rmSync(tmp, { recursive: true, force: true });
}
