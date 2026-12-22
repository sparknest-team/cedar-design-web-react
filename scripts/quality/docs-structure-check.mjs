import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  compareBilingualSymmetry,
  compareWithUpstreamManifest,
  findDisallowedNativeControls,
  parseComponentExamplesStructure,
} from "./docs-structure.mjs";

const qualityDir = path.dirname(fileURLToPath(import.meta.url));
const reactRoot = path.resolve(qualityDir, "../..");
const reactSrcRoot = path.join(reactRoot, "packages/ui/src");
const manifestPath = path.join(qualityDir, "docs-structure.json");

const rawArgs = process.argv.slice(2);
const args = new Set(rawArgs);
const showReport = args.has("--report");
const strictAll = args.has("--strict");
const componentsArg = rawArgs.find(arg => arg.startsWith("--components="));
const filterComponents = componentsArg
  ? new Set(componentsArg.slice("--components=".length).split(",").map(s => s.trim()).filter(Boolean))
  : null;

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const pendingSet = new Set(manifest.pendingParity ?? []);
if (!filterComponents && pendingSet.size > 0 && !args.has("--allow-pending")) {
  throw new Error(
    `docs-structure.json must not retain pendingParity exemptions (${pendingSet.size} found: ${[...pendingSet].join(", ")})`,
  );
}
const componentIds = Object.keys(manifest.components)
  .filter(id => !filterComponents || filterComponents.has(id))
  .sort();
if (filterComponents) {
  for (const requested of filterComponents) {
    if (!manifest.components[requested]) {
      throw new Error(`Unknown component in --components: ${requested}`);
    }
  }
}

const enforcedFailures = [];
const pendingReport = [];
const readyToGraduate = [];

for (const id of componentIds) {
  const expected = manifest.components[id];
  const isPending = !strictAll && pendingSet.has(id);
  const zhPath = path.join(reactSrcRoot, id, "EXAMPLES.zh-CN.md");
  const enPath = path.join(reactSrcRoot, id, "EXAMPLES.en-US.md");
  const issues = [];

  if (!existsSync(zhPath)) issues.push("missing EXAMPLES.zh-CN.md");
  if (!existsSync(enPath)) issues.push("missing EXAMPLES.en-US.md");

  if (existsSync(zhPath) && existsSync(enPath)) {
    const actualZh = parseComponentExamplesStructure(await readFile(zhPath, "utf8"));
    const actualEn = parseComponentExamplesStructure(await readFile(enPath, "utf8"));

    issues.push(...compareBilingualSymmetry(actualZh, actualEn));
    issues.push(...compareWithUpstreamManifest(expected, actualZh, actualEn));

    const zhDemos = actualZh.chapters.flatMap(ch => [...ch.directDemos, ...ch.entries.flatMap(e => e.demos)]);
    const enDemos = actualEn.chapters.flatMap(ch => [...ch.directDemos, ...ch.entries.flatMap(e => e.demos)]);

    for (const rel of zhDemos) {
      if (!rel.endsWith(".zh-CN.tsx")) issues.push(`EXAMPLES.zh-CN.md references non-zh-CN demo: ${rel}`);
      const file = path.resolve(reactSrcRoot, id, rel);
      if (!existsSync(file)) {
        issues.push(`missing demo file referenced in EXAMPLES.zh-CN.md: ${rel}`);
      } else {
        const pairFile = file.replace(/\.zh-CN\.tsx$/, ".en-US.tsx");
        if (!existsSync(pairFile)) issues.push(`missing paired .en-US.tsx file for ${rel}`);
        for (const msg of findDisallowedNativeControls(await readFile(file, "utf8"))) {
          issues.push(`${rel}: ${msg}`);
        }
      }
    }
    for (const rel of enDemos) {
      if (!rel.endsWith(".en-US.tsx")) issues.push(`EXAMPLES.en-US.md references non-en-US demo: ${rel}`);
      const file = path.resolve(reactSrcRoot, id, rel);
      if (!existsSync(file)) {
        issues.push(`missing demo file referenced in EXAMPLES.en-US.md: ${rel}`);
      } else {
        const pairFile = file.replace(/\.en-US\.tsx$/, ".zh-CN.tsx");
        if (!existsSync(pairFile)) issues.push(`missing paired .zh-CN.tsx file for ${rel}`);
        for (const msg of findDisallowedNativeControls(await readFile(file, "utf8"))) {
          issues.push(`${rel}: ${msg}`);
        }
      }
    }
  }

  if (issues.length > 0) {
    if (isPending) {
      pendingReport.push({ id, issues });
    } else {
      enforcedFailures.push({ id, issues });
    }
  } else if (isPending) {
    readyToGraduate.push(id);
  }
}

if (showReport && pendingReport.length > 0) {
  console.log(`Pending docs parity backlog (${pendingReport.length} components):`);
  for (const { id, issues } of pendingReport) {
    console.log(`  [${id}] (${issues.length} issue(s))`);
    for (const issue of issues) {
      console.log(`    - ${issue}`);
    }
  }
}

if (readyToGraduate.length > 0) {
  console.log(
    `Note: ${readyToGraduate.length} pending component(s) now satisfy full parity and can be locked via pnpm sync:docs-manifest: ${readyToGraduate.join(", ")}`,
  );
}

if (enforcedFailures.length > 0) {
  const summary = enforcedFailures
    .map(({ id, issues }) => `  [${id}]\n${issues.map(issue => `    - ${issue}`).join("\n")}`)
    .join("\n");
  throw new Error(`Docs structure parity check failed for ${enforcedFailures.length} enforced component(s):\n${summary}`);
}

const pendingInScope = componentIds.filter(id => !strictAll && pendingSet.has(id)).length;
const enforcedCount = componentIds.length - pendingInScope + readyToGraduate.length;
console.log(
  `Verified docs structure parity (${enforcedCount}/${componentIds.length} components locked at 100% parity; ${pendingReport.length} pending in manifest)`,
);
