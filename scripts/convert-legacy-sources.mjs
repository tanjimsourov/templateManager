import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { templateSources } from "./template-sources.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const referenceRoot = path.join(root, "references", "open-source");
const outputDir = path.join(root, "references");
const manifestPath = path.join(outputDir, "conversion-manifest.json");
const summaryPath = path.join(outputDir, "conversion-summary.md");

const ignoredDirs = new Set([".git", "node_modules", ".next", "dist", "build", "vendor"]);

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!ignoredDirs.has(entry.name)) {
        walk(path.join(dir, entry.name), files);
      }
      continue;
    }
    files.push(path.join(dir, entry.name));
  }
  return files;
}

function readSmall(filePath) {
  const stat = fs.statSync(filePath);
  if (stat.size > 750_000) return "";
  return fs.readFileSync(filePath, "utf8");
}

function countPattern(files, pattern) {
  let count = 0;
  for (const file of files) {
    const content = readSmall(file);
    if (pattern.test(content)) count += 1;
  }
  return count;
}

function detectSections(htmlFiles) {
  const sections = new Set();
  for (const file of htmlFiles.slice(0, 30)) {
    const html = readSmall(file).toLowerCase();
    for (const id of ["header", "hero", "features", "about", "services", "gallery", "pricing", "testimonial", "contact", "footer"]) {
      if (html.includes(id)) sections.add(id);
    }
  }
  return [...sections];
}

const manifest = templateSources.map((source) => {
  const dir = path.join(referenceRoot, source.key);
  const files = walk(dir);
  const htmlFiles = files.filter((file) => /\.(html?|hbs|njk|liquid)$/i.test(file));
  const cssFiles = files.filter((file) => /\.(css|scss|sass|less)$/i.test(file));
  const jsFiles = files.filter((file) => /\.(js|jsx|ts|tsx)$/i.test(file));
  const allTextFiles = [...htmlFiles, ...cssFiles, ...jsFiles];
  const jqueryFiles = countPattern(allTextFiles, /\bjquery\b|\$\(/i);
  const bootstrapFiles = countPattern(allTextFiles, /\bbootstrap\b|data-bs-|data-toggle=/i);
  const inlineScriptFiles = countPattern(htmlFiles, /<script[\s>]/i);

  return {
    key: source.key,
    repoUrl: source.repoUrl,
    localPath: path.relative(root, dir).replace(/\\/g, "/"),
    files: {
      html: htmlFiles.length,
      css: cssFiles.length,
      js: jsFiles.length
    },
    legacyTechnology: {
      jqueryFiles,
      bootstrapFiles,
      inlineScriptFiles
    },
    detectedSections: detectSections(htmlFiles),
    conversionTarget:
      "Modern Husmerk TSX template using typed editable elements, CSS variables, responsive grids, and editor-safe HTML/CSS output.",
    conversionRule:
      "Use legacy source to understand sections and behavior, then rewrite as original Husmerk code. Remove jQuery and old plugins; replace interactions with React state, CSS animation, or editor configuration."
  };
});

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
fs.writeFileSync(
  summaryPath,
  `# Legacy Conversion Summary

Generated: ${new Date().toISOString()}

This report scans downloaded open-source references and identifies old technology to replace while building Husmerk-owned templates.

${manifest
  .map(
    (item) => `## ${item.key}

- Source: ${item.repoUrl}
- Local reference: \`${item.localPath}\`
- HTML/CSS/JS files: ${item.files.html}/${item.files.css}/${item.files.js}
- jQuery-like files: ${item.legacyTechnology.jqueryFiles}
- Bootstrap-like files: ${item.legacyTechnology.bootstrapFiles}
- Inline script HTML files: ${item.legacyTechnology.inlineScriptFiles}
- Detected sections: ${item.detectedSections.join(", ") || "none detected"}
- Target: ${item.conversionTarget}
`
  )
  .join("\n")}
`,
  "utf8"
);

console.log(`Conversion manifest written to ${path.relative(root, manifestPath)}`);
console.log(`Conversion summary written to ${path.relative(root, summaryPath)}`);
