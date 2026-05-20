import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { templateSources } from "./template-sources.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const referenceRoot = path.join(root, "references", "open-source");
const manifestPath = path.join(root, "references", "source-download-manifest.json");

function assertInsideWorkspace(target) {
  const resolved = path.resolve(target);
  if (!resolved.startsWith(root)) {
    throw new Error(`Refusing to write outside workspace: ${resolved}`);
  }
  return resolved;
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: root,
    stdio: "inherit",
    shell: false,
    ...options
  });
  return result.status === 0;
}

fs.mkdirSync(assertInsideWorkspace(referenceRoot), { recursive: true });

const downloaded = [];
for (const source of templateSources) {
  const target = assertInsideWorkspace(path.join(referenceRoot, source.key));
  let ok = false;
  if (fs.existsSync(path.join(target, ".git"))) {
    console.log(`Updating ${source.key}`);
    run("git", ["-C", target, "config", "core.longpaths", "true"]);
    ok = run("git", ["-C", target, "pull", "--ff-only"]);
    if (ok) {
      ok = run("git", ["-C", target, "checkout", "-f", "HEAD"]);
    }
  } else {
    console.log(`Cloning ${source.key}`);
    ok = run("git", ["-c", "core.longpaths=true", "clone", "--depth", "1", source.repoUrl, target]);
  }
  downloaded.push({
    ...source,
    localPath: path.relative(root, target).replace(/\\/g, "/"),
    downloadedAt: new Date().toISOString(),
    status: ok ? "downloaded" : "failed",
    purpose: "Reference only. Convert structure and ideas into original Husmerk TSX; do not ship copied legacy code."
  });
}

fs.mkdirSync(path.dirname(assertInsideWorkspace(manifestPath)), { recursive: true });
fs.writeFileSync(manifestPath, `${JSON.stringify(downloaded, null, 2)}\n`, "utf8");
console.log(`Source download manifest written to ${path.relative(root, manifestPath)}`);
