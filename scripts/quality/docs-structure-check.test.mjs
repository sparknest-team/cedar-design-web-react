import assert from "node:assert/strict";
import test from "node:test";
import {
  compareBilingualSymmetry,
  compareWithUpstreamManifest,
  findDisallowedNativeControls,
  parseComponentExamplesStructure,
  toManifestShape,
} from "./docs-structure.mjs";

test("extracts intro, example chapters, and entries from upstream README stopping at ## API", () => {
  const upstream = [
    "---",
    "permalink: /components/input-tag/",
    "---",
    "",
    "# InputTag 标签输入",
    "",
    "用来输入标签。",
    "",
    "## 基础示例",
    "",
    "### 基础用法",
    "",
    "<demo src=\"./__demos__/basic.vue\"></demo>",
    "",
    "## 加载与等待",
    "",
    "### 受控加载",
    "",
    "<demo src=\"./__demos__/loading.vue\"></demo>",
    "",
    "### 字段状态与原生输入",
    "",
    "纯说明小节。",
    "",
    "## 编辑与确认",
    "",
    "无示例的纯参考章节不计入示例章节。",
    "",
    "## API",
    "",
    "### InputTag Props",
  ].join("\n");

  const parsed = parseComponentExamplesStructure(upstream, { isFullReadme: true });
  assert.equal(parsed.hasIntro, true);
  assert.equal(parsed.chapters.length, 2);
  assert.equal(parsed.chapters[0].title, "基础示例");
  assert.equal(parsed.chapters[0].entries[0].title, "基础用法");
  assert.equal(parsed.chapters[0].entries[0].demoCount, 1);
  assert.equal(parsed.chapters[1].entries.length, 2);
  assert.equal(parsed.chapters[1].entries[0].title, "受控加载");
  assert.equal(parsed.chapters[1].entries[0].demoCount, 1);
  assert.equal(parsed.chapters[1].entries[1].title, "字段状态与原生输入");
  assert.equal(parsed.chapters[1].entries[1].demoCount, 0);
});

test("detects missing intro, chapter/demo drift, bilingual asymmetry, and bare native controls", () => {
  const expected = {
    zh: toManifestShape(
      parseComponentExamplesStructure("组件导语。\n\n## 基础示例\n\n### 基础用法\n\n<demo src=\"./a.vue\"></demo>"),
    ),
    en: toManifestShape(
      parseComponentExamplesStructure("Component intro.\n\n## Basic examples\n\n### Basic usage\n\n<demo src=\"./a.en-US.vue\"></demo>"),
    ),
  };

  const reactZhMissingIntro = parseComponentExamplesStructure(
    "## 基础示例\n\n### 基础用法\n\n<demo src=\"./A.zh-CN.tsx\"></demo>\n\n### 多出来的示例\n\n<demo src=\"./Extra.zh-CN.tsx\"></demo>",
  );
  const reactEn = parseComponentExamplesStructure(
    "Component intro.\n\n## Basic examples\n\n### Basic usage\n\n<demo src=\"./A.en-US.tsx\"></demo>",
  );

  const symmetryIssues = compareBilingualSymmetry(reactZhMissingIntro, reactEn);
  assert.ok(symmetryIssues.some(msg => msg.includes("intro mismatch")));
  assert.ok(symmetryIssues.some(msg => msg.includes("entry count mismatch")));

  const parityIssues = compareWithUpstreamManifest(expected, reactZhMissingIntro, reactEn);
  assert.ok(parityIssues.some(msg => msg.includes("missing top component intro")));
  assert.ok(parityIssues.some(msg => msg.includes("H3 entry count mismatch")));

  const controlIssues = findDisallowedNativeControls(
    `export default function Demo() {\n  return <div><input type="checkbox" /><button type="button">Go</button></div>;\n}`,
  );
  assert.equal(controlIssues.length, 2);

  const optedOutIssues = findDisallowedNativeControls(
    `export default function Demo() {\n  return <button type="reset" data-native-demo>Reset</button>;\n}`,
  );
  assert.equal(optedOutIssues.length, 0);
});
