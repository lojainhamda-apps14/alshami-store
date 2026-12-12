// Publishes the static storefront to the gh-pages branch (GitHub Pages: "Deploy from a branch").
// Usage: npm run deploy
import { execSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import path from "node:path";

const sh = (cmd, cwd = process.cwd()) => execSync(cmd, { cwd, stdio: "inherit", env: process.env });
const remote = execSync("git remote get-url origin").toString().trim();
const repo = path.basename(remote).replace(/\.git$/, "");

// The site lives at https://<user>.github.io/<repo>/, so every link needs the /<repo> prefix.
process.env.NEXT_PUBLIC_BASE_PATH ??= `/${repo}`;
sh("node scripts/build-static.mjs");

const out = path.join(process.cwd(), "out");
writeFileSync(path.join(out, ".nojekyll"), ""); // let GitHub serve the _next folder
sh("git init -q -b gh-pages", out);
sh("git add -A", out);
sh(`git -c user.name="deploy" -c user.email="deploy@localhost" commit -q -m "Deploy storefront"`, out);
sh(`git push -q -f "${remote}" gh-pages`, out);
console.log(`\nDeployed. Site: https://<user>.github.io/${repo}/`);
