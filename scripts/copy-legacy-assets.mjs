#!/usr/bin/env node
/**
 * Selectively copies the legacy archive files referenced from the source code
 * into the build output directory.
 *
 * Why selective: the full `institut/` legacy archive is ~2 GB. The site only
 * uses a small subset of files (admin photos, doctor photos, a few PDFs). We
 * scan the codebase for references and copy only those.
 *
 * Detected reference forms:
 *   - "/institut/strazhesko.org.ua/path/to/file.ext"
 *   - `${OLD_SITE_ROOT}/path/to/file.ext`            (with OLD_SITE_ROOT being /institut/strazhesko.org.ua)
 *   - "${SOMETHING}/path/to/file.ext"                also handled if the path has /institut/
 */
import { readFileSync, statSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC_DIRS = [path.join(ROOT, "src"), path.join(ROOT, "index.html")];
const ARCHIVE_PREFIX = "/institut/strazhesko.org.ua";
const ARCHIVE_ROOT = path.join(ROOT, "institut", "strazhesko.org.ua");
const DIST_ARCHIVE = path.join(ROOT, "dist", "institut", "strazhesko.org.ua");

const SOURCE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".html", ".css", ".md"]);

const REFERENCE_PATTERNS = [
  // Literal: "/institut/strazhesko.org.ua/foo/bar.jpg"
  /\/institut\/strazhesko\.org\.ua\/[^"'`\s)?#}]+/g,
  // Templated: ${OLD_SITE_ROOT}/foo/bar.jpg → record everything after the placeholder
  /\$\{[A-Z_]+\}(\/[^"'`\s)?#}]+)/g,
];

async function* walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === "dist" || entry.name.startsWith(".")) continue;
      yield* walk(full);
    } else if (entry.isFile() && SOURCE_EXTENSIONS.has(path.extname(entry.name))) {
      yield full;
    }
  }
}

function extractReferences(text) {
  const refs = new Set();
  for (const pattern of REFERENCE_PATTERNS) {
    for (const match of text.matchAll(pattern)) {
      let raw;
      if (pattern === REFERENCE_PATTERNS[0]) {
        raw = match[0];
      } else {
        // ${...}/foo  →  /institut/strazhesko.org.ua + /foo? Only if the templated var is OLD_SITE_ROOT
        // We can't be sure of the variable. Heuristic: only accept if the captured tail starts with /wp-content
        // or another known archive sub-path. Otherwise skip.
        const tail = match[1];
        if (!/^\/(wp-content|upload|naukovo-klinichni-pidrozdili|administratsiya|conf|fotogalereya|news|contacts|kontakti-dlya-zvernennya|institut|other)/i.test(tail)) {
          continue;
        }
        raw = `${ARCHIVE_PREFIX}${tail}`;
      }
      // Strip query and hash if any slipped in
      raw = raw.split("?")[0].split("#")[0];
      // Skip directory references like /institut/strazhesko.org.ua/conf/.../index.html — actually keep them
      // Skip purely external slugs (no extension and no trailing slash)
      const ext = path.extname(raw);
      if (!ext && !raw.endsWith("/")) continue;
      refs.add(raw);
    }
  }
  return refs;
}

async function collectReferences() {
  const all = new Set();
  for (const target of SRC_DIRS) {
    if (!existsSync(target)) continue;
    const stat = statSync(target);
    if (stat.isFile()) {
      const text = readFileSync(target, "utf8");
      for (const r of extractReferences(text)) all.add(r);
    } else {
      for await (const file of walk(target)) {
        const text = readFileSync(file, "utf8");
        for (const r of extractReferences(text)) all.add(r);
      }
    }
  }
  return Array.from(all).sort();
}

function copyOne(reference) {
  // reference: "/institut/strazhesko.org.ua/foo/bar.jpg"
  const rel = reference.slice(ARCHIVE_PREFIX.length).replace(/^\//, "");
  const src = path.join(ARCHIVE_ROOT, rel);
  const dest = path.join(DIST_ARCHIVE, rel);
  if (!existsSync(src)) {
    return { reference, status: "missing" };
  }
  const srcStat = statSync(src);
  if (srcStat.isDirectory()) {
    return { reference, status: "skipped-directory" };
  }
  mkdirSync(path.dirname(dest), { recursive: true });
  copyFileSync(src, dest);
  return { reference, status: "copied", size: srcStat.size };
}

async function main() {
  console.log(`[copy-legacy] scanning ${SRC_DIRS.length} entry points for /institut/ references...`);
  const refs = await collectReferences();
  console.log(`[copy-legacy] found ${refs.length} unique references`);

  let copied = 0;
  let totalBytes = 0;
  const missing = [];
  for (const r of refs) {
    const result = copyOne(r);
    if (result.status === "copied") {
      copied += 1;
      totalBytes += result.size ?? 0;
    } else if (result.status === "missing") {
      missing.push(r);
    }
  }

  console.log(`[copy-legacy] copied ${copied} files, total ${(totalBytes / 1024 / 1024).toFixed(2)} MB`);
  if (missing.length > 0) {
    console.warn(`[copy-legacy] WARNING: ${missing.length} referenced file(s) not found in archive:`);
    for (const m of missing.slice(0, 20)) console.warn(`  - ${m}`);
    if (missing.length > 20) console.warn(`  ... and ${missing.length - 20} more`);
  }
}

main().catch((err) => {
  console.error("[copy-legacy] FAILED:", err);
  process.exit(1);
});
