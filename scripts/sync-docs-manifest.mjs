import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  compareBilingualSymmetry,
  compareWithUpstreamManifest,
  findDisallowedNativeControls,
  parseComponentExamplesStructure,
  toManifestShape,
} from "./quality/docs-structure.mjs";

const reactRoot = path.resolve(import.meta.dirname, "..");
const reactSrcRoot = path.join(reactRoot, "packages/ui/src");
const manifestPath = path.join(reactRoot, "scripts/quality/docs-structure.json");

function parseArgs(argv) {
  let source = path.resolve(reactRoot, "../cedar-design-web");
  let recomputePending = false;
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === "--recompute-pending") {
      recomputePending = true;
    } else if (arg === "--source") {
      const next = argv[index + 1];
      if (!next) throw new Error("Missing path after --source");
      source = path.resolve(process.cwd(), next);
      index += 1;
    } else if (arg.startsWith("--source=")) {
      source = path.resolve(process.cwd(), arg.slice("--source=".length));
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
  return { source, recomputePending };
}

const { source, recomputePending } = parseArgs(process.argv.slice(2));
const sourceSrcRoot = path.join(source, "packages/ui/src");

const previousManifest = existsSync(manifestPath)
  ? JSON.parse(await readFile(manifestPath, "utf8"))
  : null;
const previousPending = previousManifest ? new Set(previousManifest.pendingParity ?? []) : null;

const entries = (await readdir(sourceSrcRoot, { withFileTypes: true }))
  .filter(entry => entry.isDirectory() && !entry.name.startsWith("_"))
  .map(entry => entry.name)
  .sort();

const components = {};
const pendingParity = [];

for (const id of entries) {
  const zhReadmePath = path.join(sourceSrcRoot, id, "README.md");
  if (!existsSync(zhReadmePath)) continue;
  const enReadmePath = path.join(sourceSrcRoot, id, "README.en-US.md");

  const zhParsed = parseComponentExamplesStructure(await readFile(zhReadmePath, "utf8"), { isFullReadme: true });
  const enParsed = existsSync(enReadmePath)
    ? parseComponentExamplesStructure(await readFile(enReadmePath, "utf8"), { isFullReadme: true })
    : null;

  // Skip pure reference/prose docs without any example demos in upstream README.
  const totalDemos = zhParsed.chapters.reduce(
    (sum, ch) => sum + ch.directDemoCount + ch.entries.reduce((acc, e) => acc + e.demoCount, 0),
    0,
  );
  if (totalDemos === 0) continue;

  const expected = {
    zh: toManifestShape(zhParsed),
    ...(enParsed ? { en: toManifestShape(enParsed) } : {}),
  };
  components[id] = expected;

  const reactZhPath = path.join(reactSrcRoot, id, "EXAMPLES.zh-CN.md");
  const reactEnPath = path.join(reactSrcRoot, id, "EXAMPLES.en-US.md");
  let hasIssues = false;
  if (!existsSync(reactZhPath) || !existsSync(reactEnPath)) {
    hasIssues = true;
  } else {
    const actualZh = parseComponentExamplesStructure(await readFile(reactZhPath, "utf8"));
    const actualEn = parseComponentExamplesStructure(await readFile(reactEnPath, "utf8"));
    const issues = [
      ...compareBilingualSymmetry(actualZh, actualEn),
      ...compareWithUpstreamManifest(expected, actualZh, actualEn),
    ];
    const demoRefs = [
      ...actualZh.chapters.flatMap(ch => [...ch.directDemos, ...ch.entries.flatMap(e => e.demos)]),
      ...actualEn.chapters.flatMap(ch => [...ch.directDemos, ...ch.entries.flatMap(e => e.demos)]),
    ];
    for (const rel of demoRefs) {
      const demoFile = path.resolve(reactSrcRoot, id, rel);
      if (!existsSync(demoFile)) {
        issues.push(`missing demo file: ${rel}`);
      } else {
        const controlIssues = findDisallowedNativeControls(await readFile(demoFile, "utf8"));
        if (controlIssues.length) issues.push(...controlIssues);
      }
    }
    hasIssues = issues.length > 0;
  }

  if (hasIssues) {
    if (!previousPending || recomputePending || previousPending.has(id)) {
      pendingParity.push(id);
    } else {
      // Previously enforced component regressed — keep it enforced so check:docs-structure catches it!
    }
  }
}

const sourceCommit = execFileSync("git", ["-C", source, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const totalCount = Object.keys(components).length;
const enforcedCount = totalCount - pendingParity.length;

const manifest = {
  sourceRepository: "sparknest-team/cedar-design-web",
  sourceCommit,
  note: "Offline mirror of component example chapter/demo outline structure from cedar-design-web. Build and check:docs-structure read this React repository exclusively; sync via pnpm sync:docs-manifest.",
  pendingParity,
  components,
};

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(
  `Synced docs structure manifest for ${totalCount} components (${enforcedCount} enforced at 100% parity, ${pendingParity.length} pending) from ${sourceCommit.slice(0, 12)}`,
);
