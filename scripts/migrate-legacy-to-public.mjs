#!/usr/bin/env node
/**
 * One-shot migration: move referenced legacy files into public/media/
 * and rewrite all source-code paths from /institut/strazhesko.org.ua/...
 * to /media/... so the legacy archive folder can be deleted.
 *
 * Run once:    node scripts/migrate-legacy-to-public.mjs
 *
 * After successful run:
 *   1. Verify with `npm run lint && npm run build`
 *   2. Commit: public/media/ and source updates
 *   3. (Optional) Delete the institut/ folder — already gitignored, so
 *      git won't notice; this only frees disk space.
 */
import {
  readFileSync,
  writeFileSync,
  copyFileSync,
  mkdirSync,
  existsSync,
  statSync,
} from "node:fs";
import { readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ARCHIVE_PREFIX_OLD = "/institut/strazhesko.org.ua";
const ARCHIVE_PREFIX_NEW = "/media";
const ARCHIVE_ROOT = path.join(ROOT, "institut", "strazhesko.org.ua");
const PUBLIC_MEDIA = path.join(ROOT, "public", "media");

const SOURCE_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".html", ".css", ".md"]);
const SCAN_TARGETS = [path.join(ROOT, "src"), path.join(ROOT, "index.html")];

const REFERENCE_PATTERNS = [
  /\/institut\/strazhesko\.org\.ua\/[^"'`\s)?#}]+/g,
  /\$\{[A-Z_]+\}(\/[^"'`\s)?#}]+)/g,
];

const EXCLUDE_FROM_REWRITE = new Set([
  // Don't rewrite the migration script itself or the asset copier (they reference the legacy on purpose).
  path.join(ROOT, "scripts", "migrate-legacy-to-public.mjs"),
  path.join(ROOT, "scripts", "copy-legacy-assets.mjs"),
]);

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
        const tail = match[1];
        if (
          !/^\/(wp-content|upload|naukovo-klinichni-pidrozdili|administratsiya|conf|fotogalereya|news|contacts|kontakti-dlya-zvernennya|institut|other)/i.test(
            tail
          )
        ) {
          continue;
        }
        raw = `${ARCHIVE_PREFIX_OLD}${tail}`;
      }
      raw = raw.split("?")[0].split("#")[0];
      const ext = path.extname(raw);
      if (!ext && !raw.endsWith("/")) continue;
      refs.add(raw);
    }
  }
  return refs;
}

async function collectReferences() {
  const all = new Set();
  for (const target of SCAN_TARGETS) {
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
  const rel = reference.slice(ARCHIVE_PREFIX_OLD.length).replace(/^\//, "");
  const src = path.join(ARCHIVE_ROOT, rel);
  const dest = path.join(PUBLIC_MEDIA, rel);
  if (!existsSync(src)) return { reference, status: "missing" };
  const srcStat = statSync(src);
  if (srcStat.isDirectory()) return { reference, status: "skipped-directory" };
  mkdirSync(path.dirname(dest), { recursive: true });
  copyFileSync(src, dest);
  return { reference, status: "copied", size: srcStat.size };
}

async function rewriteSourceFiles() {
  let filesChanged = 0;
  let occurrencesReplaced = 0;
  for (const target of SCAN_TARGETS) {
    if (!existsSync(target)) continue;
    const stat = statSync(target);
    const files = [];
    if (stat.isFile()) files.push(target);
    else for await (const f of walk(target)) files.push(f);

    for (const file of files) {
      if (EXCLUDE_FROM_REWRITE.has(file)) continue;
      const before = readFileSync(file, "utf8");
      // Replace prefix in literal paths
      const after = before.split(ARCHIVE_PREFIX_OLD).join(ARCHIVE_PREFIX_NEW);
      if (after !== before) {
        const matches = before.split(ARCHIVE_PREFIX_OLD).length - 1;
        writeFileSync(file, after, "utf8");
        filesChanged += 1;
        occurrencesReplaced += matches;
        console.log(`  rewrote ${path.relative(ROOT, file)} (${matches} occurrence${matches === 1 ? "" : "s"})`);
      }
    }
  }
  return { filesChanged, occurrencesReplaced };
}

async function main() {
  console.log(`[migrate] scanning for /institut/ references in src and index.html...`);
  const refs = await collectReferences();
  console.log(`[migrate] found ${refs.length} unique referenced files`);

  console.log(`[migrate] copying files into public/media/ ...`);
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
  console.log(`[migrate] copied ${copied} files, total ${(totalBytes / 1024 / 1024).toFixed(2)} MB`);
  if (missing.length > 0) {
    console.warn(`[migrate] WARNING: ${missing.length} referenced file(s) not in archive:`);
    for (const m of missing.slice(0, 20)) console.warn(`  - ${m}`);
    if (missing.length > 20) console.warn(`  ... and ${missing.length - 20} more`);
  }

  console.log(`\n[migrate] rewriting source files: ${ARCHIVE_PREFIX_OLD} → ${ARCHIVE_PREFIX_NEW}`);
  const { filesChanged, occurrencesReplaced } = await rewriteSourceFiles();
  console.log(`[migrate] updated ${filesChanged} file(s), ${occurrencesReplaced} occurrence(s) total`);

  console.log(`\n[migrate] DONE.`);
  console.log(`Next:`);
  console.log(`  1. npm run lint && npm run build   (verify no broken paths)`);
  console.log(`  2. git diff src/ index.html        (review path replacements)`);
  console.log(`  3. git add public/media src/ index.html && git commit`);
  console.log(`  4. (Later, when ready) Delete the institut/ folder from disk.`);
  console.log(`     The deploy scripts will continue to work — copy-legacy-assets.mjs becomes a no-op.`);
}

main().catch((err) => {
  console.error("[migrate] FAILED:", err);
  process.exit(1);
});
