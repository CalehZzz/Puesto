import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, renameSync, rmSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const apiDir = join(root, "src/app/api");
const stashDir = join(root, ".puesto-api-stash");

if (existsSync(apiDir)) {
  rmSync(stashDir, { recursive: true, force: true });
  mkdirSync(join(root, "src/app"), { recursive: true });
  renameSync(apiDir, stashDir);
}

const result = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  env: { ...process.env, GITHUB_PAGES: "true" },
  shell: false,
});

if (existsSync(stashDir)) {
  rmSync(apiDir, { recursive: true, force: true });
  renameSync(stashDir, apiDir);
}

process.exit(result.status ?? 1);
