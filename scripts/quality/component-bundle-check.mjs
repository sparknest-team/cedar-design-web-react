import { access, mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { build } from "vite";
import uiBuild from "../../packages/ui/ui-build.config.mjs";
import { sourceImports } from "./package-boundary-check.mjs";

const root = process.cwd();
const uiRoot = path.resolve(root, "packages/ui");
const esRoot = path.join(uiRoot, "es");
const pkg = JSON.parse(await readFile(path.join(uiRoot, "package.json"), "utf8"));

const englishSentinels = [
  "Finish editing the current field first.",
  "Omitted breadcrumb items",
  "Task schedule",
  "Color saturation and brightness",
];

const lightweightEntries = [
  "button",
  "empty",
  "alert",
  "tag",
  "badge",
  "space",
  "config-provider",
];

const heavyLeakSentinels = [
  "DefaultValidateMessage",
  "is not deep equal",
  "require_b_validate",
  "十一月",
  "任务日程",
];

const externalDeps = [
  /^react(?:\/|$)/,
  /^react-dom(?:\/|$)/,
  ...Object.keys(pkg.dependencies ?? {}).map(
    (dep) => new RegExp(`^${dep.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:\\/|$)`),
  ),
];

async function collectReachableEsFiles(entryFile) {
  const visited = new Set();
  const queue = [entryFile];
  while (queue.length > 0) {
    const current = queue.shift();
    if (visited.has(current)) continue;
    visited.add(current);
    const code = await readFile(current, "utf8");
    for (const specifier of sourceImports(current, code)) {
      if (!specifier.startsWith(".")) continue;
      const target = path.resolve(path.dirname(current), specifier);
      if (target.startsWith(esRoot) && target.endsWith(".js") && !visited.has(target)) {
        queue.push(target);
      }
    }
  }
  return [...visited].map((file) => path.relative(esRoot, file).replaceAll("\\", "/"));
}

async function bundleEntryCode(virtualSource, resolveDir, alias = {}) {
  const tempDir = await mkdtemp(path.join(tmpdir(), "cedar-bundle-gate-"));
  const entryPath = path.join(tempDir, "entry.js");
  try {
    await writeFile(entryPath, virtualSource, "utf8");
    const result = await build({
      configFile: false,
      root: resolveDir,
      logLevel: "silent",
      resolve: { alias },
      build: {
        write: false,
        minify: false,
        rolldownOptions: {
          input: entryPath,
          preserveEntrySignatures: "exports-only",
          external: externalDeps,
        },
      },
    });
    const outputs = Array.isArray(result) ? result : [result];
    return outputs
      .flatMap((item) => ("output" in item ? item.output : []))
      .filter((chunk) => chunk.type === "chunk")
      .map((chunk) => chunk.code)
      .join("\n");
  } finally {
    await rm(tempDir, { recursive: true, force: true });
  }
}

const entriesToCheck = [...new Set([...uiBuild.components, "config-provider"])];
const concurrency = 10;
let cursor = 0;

async function worker() {
  while (cursor < entriesToCheck.length) {
    const entry = entriesToCheck[cursor++];
    const entryFile = path.join(esRoot, entry, "index.js");
    await access(entryFile);

    const reachable = await collectReachableEsFiles(entryFile);
    for (const file of reachable) {
      if (
        file === "locale/index.js" ||
        /^locale\/(?:en-us|zh-cn|zh-tw|zh-hk|ja-jp|fa-ir)\/index\.js$/.test(file) ||
        /(?:^|\/)(?:en-us|zh-cn|zh-tw|zh-hk|ja-jp|fa-ir)-[^/]+\.js$/.test(file)
      ) {
        throw new Error(`${entry}: single-component ESM graph leaks full locale chunk (${file})`);
      }
    }

    const code = await bundleEntryCode(
      `export * from ${JSON.stringify(entryFile)};\n`,
      uiRoot,
    );
    if (code.trim().length < 20) {
      throw new Error(`${entry}: single-component bundle produced empty output`);
    }

    for (const sentinel of englishSentinels) {
      if (code.includes(sentinel)) {
        throw new Error(`${entry}: single-component bundle leaks en-US locale sentinel "${sentinel}"`);
      }
    }

    if (lightweightEntries.includes(entry)) {
      for (const sentinel of heavyLeakSentinels) {
        if (code.includes(sentinel)) {
          throw new Error(`${entry}: lightweight component bundle leaks unrelated heavy payload "${sentinel}"`);
        }
      }
    }
  }
}

await Promise.all(Array.from({ length: concurrency }, () => worker()));

// Verify en-US language pack itself has zero b-validate CJS wrapper or zh-CN leakage.
const enEntryFile = path.join(esRoot, "locale/en-us/index.js");
await access(enEntryFile);
const enPackCode = await bundleEntryCode(`export * from ${JSON.stringify(enEntryFile)};\n`, uiRoot);
for (const forbidden of ["require_b_validate", "__commonJS", "暂无数据", "十一月", "任务日程"]) {
  if (enPackCode.includes(forbidden)) {
    throw new Error(`locale/en-us: language pack bundle leaks unexpected payload "${forbidden}"`);
  }
}
for (const expected of ["No Data", "Task schedule", "#{field} is not deep equal with #{deepEqual}"]) {
  if (!enPackCode.includes(expected)) {
    throw new Error(`locale/en-us: language pack bundle is missing "${expected}"`);
  }
}

// Verify consumer bundle importing Empty + ConfigProvider + locale/en-US via package exports.
const consumerDir = await mkdtemp(path.join(tmpdir(), "cedar-i18n-consumer-"));
try {
  const scopedDir = path.join(consumerDir, "node_modules/@cedar-design");
  await mkdir(scopedDir, { recursive: true });
  await symlink(uiRoot, path.join(scopedDir, "ui-react"), "dir");
  const consumerEntry = path.join(consumerDir, "main.js");
  await writeFile(
    consumerEntry,
    [
      'import React from "react";',
      'import Empty from "@cedar-design/ui-react/empty";',
      'import ConfigProvider from "@cedar-design/ui-react/config-provider";',
      'import enUS, { cedarEnUS } from "@cedar-design/ui-react/locale/en-US";',
      "export function App() {",
      "  return React.createElement(ConfigProvider, { locale: enUS ?? cedarEnUS }, React.createElement(Empty));",
      "}",
    ].join("\n"),
    "utf8",
  );
  const result = await build({
    configFile: false,
    root: consumerDir,
    logLevel: "silent",
    build: {
      write: false,
      minify: false,
      rolldownOptions: {
        input: consumerEntry,
        preserveEntrySignatures: "exports-only",
        external: [/^react(?:\/|$)/, /^react-dom(?:\/|$)/],
      },
    },
  });
  const outputs = Array.isArray(result) ? result : [result];
  const consumerCode = outputs
    .flatMap((item) => ("output" in item ? item.output : []))
    .filter((chunk) => chunk.type === "chunk")
    .map((chunk) => chunk.code)
    .join("\n");

  if (!consumerCode.includes("No Data")) {
    throw new Error("Consumer on-demand en-US bundle is missing English Empty translation");
  }
  for (const bloat of [
    "十一月",
    "任务日程",
    "请先完成当前字段编辑",
    "冻结至左侧",
    "释放文件并开始上传",
    "颜色饱和度和亮度",
    "require_b_validate",
  ]) {
    if (consumerCode.includes(bloat)) {
      throw new Error(`Consumer on-demand en-US bundle leaks full zh-CN or CJS bloat "${bloat}"`);
    }
  }
} finally {
  await rm(consumerDir, { recursive: true, force: true });
}

console.log(
  `Component bundle gate passed: ${entriesToCheck.length} entries verified (zero en-US leakage, ${lightweightEntries.length} lightweight entries free of heavy locale/CJS bloat, consumer subpath bundle verified)`,
);
