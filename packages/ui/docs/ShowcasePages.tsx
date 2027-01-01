import { useMemo, useState } from "react";
import { Button } from "@cedar-design/ui-react/button";
import { Checkbox } from "@cedar-design/ui-react/checkbox";
import { ConfigProvider } from "@cedar-design/ui-react/config-provider";
import { Input } from "@cedar-design/ui-react/input";
import { cedarEnUS, cedarZhCN } from "@cedar-design/ui-react/locale";
import { Progress } from "@cedar-design/ui-react/progress";
import { RadioGroup } from "@cedar-design/ui-react/radio";
import { Select } from "@cedar-design/ui-react/select";
import { ComponentApi, ComponentApiOutline } from "./ComponentApi";
import { LocalizedExample } from "./ComponentExamples";
import navigation from "./component-navigation.json";
import {
  dedicatedComponentPages,
  docsHref,
  localizedComponentPages,
  practicesRoute,
  showcaseAsyncSelectionRoute,
  showcaseComponentsRoute,
  showcaseCrossPlatformRoute,
  showcaseDataWorkbenchRoute,
  showcaseFormsRoute,
  showcaseLoadingRoute,
  showcaseRoute,
  showcaseSchedulingRoute,
  showcaseStrengthsRoute,
  showcaseThemesRoute,
} from "./doc-routes";

import strengthsZh from "./showcase/strengths.zh-CN.md?raw";
import strengthsEn from "./showcase/strengths.en-US.md?raw";
import crossPlatformZh from "./showcase/cross-platform.zh-CN.md?raw";
import crossPlatformEn from "./showcase/cross-platform.en-US.md?raw";
import formsZh from "./showcase/forms.zh-CN.md?raw";
import formsEn from "./showcase/forms.en-US.md?raw";
import themesZh from "./showcase/themes.zh-CN.md?raw";
import themesEn from "./showcase/themes.en-US.md?raw";
import asyncSelectionZh from "./showcase/async-selection.zh-CN.md?raw";
import asyncSelectionEn from "./showcase/async-selection.en-US.md?raw";
import loadingZh from "./showcase/loading.zh-CN.md?raw";
import loadingEn from "./showcase/loading.en-US.md?raw";
import dataWorkbenchZh from "./showcase/data-workbench.zh-CN.md?raw";
import dataWorkbenchEn from "./showcase/data-workbench.en-US.md?raw";
import schedulingZh from "./showcase/scheduling.zh-CN.md?raw";
import schedulingEn from "./showcase/scheduling.en-US.md?raw";
import componentsZh from "./showcase/components.zh-CN.md?raw";
import componentsEn from "./showcase/components.en-US.md?raw";

const exampleGuides = import.meta.glob<string>("../src/*/EXAMPLES.{zh-CN,en-US}.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

const storageKey = "cedar-react-showcase-session-v1";
const getMapleReactBase = () =>
  typeof window !== "undefined" && /^(localhost|127\.0\.0\.1)$/.test(window.location.hostname)
    ? "http://localhost:9994"
    : "https://maple.show/react";

interface ScenarioTopic {
  id: string;
  route: string;
  minutes: number;
  tags: string;
  zh: { title: string; summary: string; steps: string[]; result: string };
  en: { title: string; summary: string; steps: string[]; result: string };
}

const scenarioTopics: ReadonlyArray<ScenarioTopic> = [
  {
    id: "loading",
    route: showcaseLoadingRoute,
    minutes: 3,
    tags: "Loading · FieldDecorator · Drawer · Popconfirm",
    zh: {
      title: "加载与等待",
      summary: "逐个比较字段外壳、局部区域与浮层异步关闭守卫的等待反馈。",
      steps: [
        "切换默认旋转指示器与底线加载模式，观察高度与内容保持稳定。",
        "打开抽屉与气泡确认框，体验 beforeClose 异步等待与拒绝重试。",
      ],
      result: "等待期间无布局跳动，结束后保留输入；关闭校验拒绝可原地重试。",
    },
    en: {
      title: "Loading and waiting",
      summary: "Compare pending feedback across field chrome, scoped overlays, and async close guards.",
      steps: [
        "Switch between inline spinner and bottom progress line modes on active fields.",
        "Trigger Drawer and Popconfirm beforeClose guards to test pending states and retry.",
      ],
      result: "Zero layout shift while waiting; user input survives and rejected closes allow retry.",
    },
  },
  {
    id: "cross-platform",
    route: showcaseCrossPlatformRoute,
    minutes: 1,
    tags: "Form · Select · Date · Time",
    zh: {
      title: "桌面与移动",
      summary: "同一份巡检业务模型，按桌面与移动端分别选择最自然的编辑形态。",
      steps: [
        "在桌面端就近展开部门、日期与时间面板并直接修改。",
        "对照移动端 Maple 的 Popup 草稿确认与取消保留原值机制。",
      ],
      result: "两端共享同一套公共 API 与语义 Token，交互密度按输入设备适配。",
    },
    en: {
      title: "Desktop and mobile",
      summary: "One domain model paired with platform-appropriate inline vs. popup editing.",
      steps: [
        "Open department, date, and time pickers inline on Cedar desktop.",
        "Compare with Maple mobile popup draft isolation and cancel preservation.",
      ],
      result: "Shared prop contracts and design tokens with device-native ergonomics.",
    },
  },
  {
    id: "forms",
    route: showcaseFormsRoute,
    minutes: 2,
    tags: "Form · FieldDecorator · Input · Select",
    zh: {
      title: "一致的表单体验",
      summary: "从跨字段几何对齐、阅读态切入编辑到保存失败草稿恢复。",
      steps: [
        "提交空表单观察校验提示，再填入示例数据进入预览。",
        "模拟保存失败并重试，随后体验 click / dblclick 原位编辑与阅读态继承。",
      ],
      result: "保存失败不丢草稿；五档尺寸与三种变体跨输入与选择控件严丝合缝。",
    },
    en: {
      title: "Consistent forms",
      summary: "Unified field geometry, read-to-edit transitions, validation, and failure recovery.",
      steps: [
        "Validate empty required fields, populate demo values, and preview submission.",
        "Simulate a save error to verify draft retention, then test click/dblclick editing.",
      ],
      result: "Failed saves keep drafts intact; sizes and variants align across field families.",
    },
  },
  {
    id: "themes",
    route: showcaseThemesRoute,
    minutes: 1,
    tags: "Themes · ThemeProvider · Design Tokens",
    zh: {
      title: "主题与品牌",
      summary: "亮暗主题预设切换、浮层状态协调与单页局部主题变量覆盖。",
      steps: [
        "切换亮暗预设，检查按钮、文字、边框与下拉面板对比度。",
        "观察嵌套 ThemeProvider 的局部覆盖范围与 Portal 弹层继承。",
      ],
      result: "主题切换与局部覆盖严格收敛在 Provider 子树内，不污染宿主 html。",
    },
    en: {
      title: "Themes and branding",
      summary: "Light/dark presets, popup contrast checks, and scoped ThemeProvider overrides.",
      steps: [
        "Switch between light and dark presets and open selection popups.",
        "Inspect nested ThemeProvider variable overrides alongside neighboring sections.",
      ],
      result: "Scoped themes propagate to portalled popups without mutating the document root.",
    },
  },
  {
    id: "async-selection",
    route: showcaseAsyncSelectionRoute,
    minutes: 2,
    tags: "PeopleSelect · Select · AbortSignal",
    zh: {
      title: "异步数据选择",
      summary: "业务 ID 回显、防抖远程检索、共享数据源与异步校验竞态隔离。",
      steps: [
        "观察仅含人员 ID 的初始值如何回显姓名并支持阅读态操作。",
        "连续输入搜索词并测试乱序返回的异步表单校验。",
      ],
      result: "候选检索与已选 ID 解析解耦；过期异步结果不会覆盖最新状态。",
    },
    en: {
      title: "Async selection",
      summary: "Stored-ID label resolution, debounced search, shared sources, and race protection.",
      steps: [
        "Inspect how initial person IDs resolve display names and read-mode actions.",
        "Type rapid queries and resolve async validations out of order.",
      ],
      result: "Candidate search and selected-ID resolution stay decoupled and race-safe.",
    },
  },
  {
    id: "data-workbench",
    route: showcaseDataWorkbenchRoute,
    minutes: 2,
    tags: "FilterForm · Table · TableColumnManager · Upload",
    zh: {
      title: "数据工作台",
      summary: "筛选查询、表格状态流转、列分组冻结管理与目录/剪贴板文件采集。",
      steps: [
        "按条件筛选任务并流转单行状态，核对顶部指标同步变化。",
        "打开列管理调整列显隐与冻结，再体验目录读取与粘贴板图片采集。",
      ],
      result: "列表与统计同源驱动；列管理配置与上传采集可独立持久化接入。",
    },
    en: {
      title: "Data workbench",
      summary: "Synchronized table filtering, KPIs, column governance, and folder/clipboard intake.",
      steps: [
        "Filter rows and complete tasks while watching summary counters update.",
        "Customize pinned/visible columns and capture local folders or clipboard images.",
      ],
      result: "Table rows and KPIs share one state source; column state persists cleanly.",
    },
  },
  {
    id: "scheduling",
    route: showcaseSchedulingRoute,
    minutes: 3,
    tags: "Scheduler · Resource · Capacity",
    zh: {
      title: "资源排期",
      summary: "日程拖拽改期、步长吸附拉伸、Esc 无损取消与人员设备资源建模。",
      steps: [
        "拖动与拉伸日程观察实时预计时间，并在拖拽中按 Esc 取消。",
        "在设备资源视图中体验工单分配、并发容量与维护窗口。",
      ],
      result: "Esc 取消不污染已提交日程；单一资源契约同时覆盖人员与设备排班。",
    },
    en: {
      title: "Resource scheduling",
      summary: "Drag-and-drop rescheduling, edge resizing, Esc cancel, and staff/equipment models.",
      steps: [
        "Drag or resize schedule events and press Escape mid-drag to cancel.",
        "Inspect equipment assignments, concurrency limits, and maintenance blocks.",
      ],
      result: "Canceled drags never mutate committed events; one resource model spans staff and gear.",
    },
  },
];

const scenarioMarkdownPages: Record<
  string,
  {
    id: string;
    zhTitle: string;
    enTitle: string;
    zhLead?: string;
    enLead?: string;
    zhMd: string;
    enMd: string;
  }
> = {
  [showcaseStrengthsRoute]: {
    id: "showcase-strengths",
    zhTitle: "体系特色",
    enTitle: "System features",
    zhMd: strengthsZh,
    enMd: strengthsEn,
  },
  [showcaseCrossPlatformRoute]: {
    id: "showcase-cross-platform",
    zhTitle: "桌面与移动",
    enTitle: "Desktop and mobile",
    zhLead:
      "使用相同的巡检任务、部门选项和业务模型对照双端编辑体验：Cedar 在当前字段位置就近展开选择与日期时间面板，而移动端 Maple 进入底部 Popup 草稿确认模式。",
    enLead:
      "Compare desktop and mobile editing on the exact same inspection task model: Cedar opens selection and temporal pickers inline near the field, whereas Maple mobile uses draft-isolated bottom Popups.",
    zhMd: crossPlatformZh,
    enMd: crossPlatformEn,
  },
  [showcaseFormsRoute]: {
    id: "showcase-forms",
    zhTitle: "一致的表单体验",
    enTitle: "Consistent forms",
    zhMd: formsZh,
    enMd: formsEn,
  },
  [showcaseThemesRoute]: {
    id: "showcase-themes",
    zhTitle: "主题与品牌",
    enTitle: "Themes and branding",
    zhMd: themesZh,
    enMd: themesEn,
  },
  [showcaseAsyncSelectionRoute]: {
    id: "showcase-async-selection",
    zhTitle: "异步数据选择",
    enTitle: "Async selection",
    zhMd: asyncSelectionZh,
    enMd: asyncSelectionEn,
  },
  [showcaseLoadingRoute]: {
    id: "showcase-loading",
    zhTitle: "加载与等待",
    enTitle: "Loading and waiting",
    zhMd: loadingZh,
    enMd: loadingEn,
  },
  [showcaseDataWorkbenchRoute]: {
    id: "showcase-data-workbench",
    zhTitle: "数据工作台",
    enTitle: "Data workbench",
    zhMd: dataWorkbenchZh,
    enMd: dataWorkbenchEn,
  },
  [showcaseSchedulingRoute]: {
    id: "showcase-scheduling",
    zhTitle: "资源排期",
    enTitle: "Resource scheduling",
    zhMd: schedulingZh,
    enMd: schedulingEn,
  },
  [showcaseComponentsRoute]: {
    id: "showcase-components",
    zhTitle: "逐组件对照",
    enTitle: "Component comparisons",
    zhLead:
      "按开发任务检索 Cedar React 全量桌面组件、章节主题与现有可运行交互示例，快速定位每个业务场景对应的组件入口。",
    enLead:
      "Search and filter all Cedar React desktop components, chapter topics, and live runnable demos by category and workflow.",
    zhMd: componentsZh,
    enMd: componentsEn,
  },
};

function stripMdHeading(value: string) {
  return value
    .replace(/\s+\{#[a-z0-9-]+\}$/, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .trim();
}

function parseComponentCatalogSummary(english: boolean) {
  const locale = english ? "en-US" : "zh-CN";
  const dedicated = new Set(dedicatedComponentPages);
  return navigation.components
    .filter(item => localizedComponentPages.includes(item.id))
    .map(item => {
      const groupInfo = navigation.groups.find(g => g.id === item.group);
      const pascal = item.id
        .split("-")
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join("");
      const displayName = english ? pascal : item.name.startsWith(pascal) ? item.name : `${pascal} ${item.name}`;
      const raw = exampleGuides[`../src/${item.id}/EXAMPLES.${locale}.md`] ?? "";
      const chapters: string[] = [];
      const demos: Array<{ title: string }> = [];
      for (const line of raw.split("\n")) {
        const h2 = /^##\s+(.+)$/.exec(line.trim());
        if (h2) {
          chapters.push(stripMdHeading(h2[1]));
          continue;
        }
        const h3 = /^###\s+(.+)$/.exec(line.trim());
        if (h3) {
          demos.push({ title: stripMdHeading(h3[1]) });
        }
      }
      const route = dedicated.has(item.id) ? `components/${item.id}` : `components/${item.id}`;
      return {
        id: item.id,
        group: item.group,
        groupLabel: english ? (groupInfo?.en ?? item.group) : (groupInfo?.label ?? item.group),
        displayName,
        route,
        chapters,
        demos,
      };
    });
}

function readSavedShowcaseSession(): { plan: "quick" | "standard" | "deep"; completed: string[] } {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || "null");
    const plan =
      saved?.plan && ["quick", "standard", "deep"].includes(saved.plan)
        ? (saved.plan as "quick" | "standard" | "deep")
        : "standard";
    const completed = Array.isArray(saved?.completed)
      ? saved.completed.filter((id: unknown): id is string => typeof id === "string")
      : [];
    return { plan, completed };
  } catch {
    return { plan: "standard", completed: [] };
  }
}

function ShowcaseOverviewView({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  const [plan, setPlan] = useState<"quick" | "standard" | "deep">(() => readSavedShowcaseSession().plan);
  const [query, setQuery] = useState("");
  const [completed, setCompleted] = useState<string[]>(() => readSavedShowcaseSession().completed);

  function persist(nextPlan: "quick" | "standard" | "deep", nextCompleted: string[]) {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ plan: nextPlan, completed: nextCompleted }));
    } catch {
      // Ignore storage quota/privacy restrictions.
    }
  }

  const plans = [
    {
      id: "quick" as const,
      label: english ? "5 min · Core highlights (3)" : "5 分钟 · 核心亮点 (3)",
      count: 3,
    },
    {
      id: "standard" as const,
      label: english ? "10 min · Workflow loop (5)" : "10 分钟 · 业务闭环 (5)",
      count: 5,
    },
    {
      id: "deep" as const,
      label: english ? "15 min · Full tour (7)" : "15 分钟 · 全面体验 (7)",
      count: 7,
    },
  ];

  const selectedCount = plans.find(item => item.id === plan)?.count ?? 5;
  const selectedTopics = scenarioTopics.slice(0, selectedCount);
  const normalizedQuery = query.trim().toLowerCase();
  const filteredTopics = selectedTopics.filter(topic => {
    if (!normalizedQuery) return true;
    const copy = english ? topic.en : topic.zh;
    return `${copy.title} ${copy.summary} ${topic.tags} ${copy.result}`.toLowerCase().includes(normalizedQuery);
  });

  const doneCount = selectedTopics.filter(topic => completed.includes(topic.id)).length;
  const nextTopic = selectedTopics.find(topic => !completed.includes(topic.id));
  const percent = selectedTopics.length ? Math.round((doneCount / selectedTopics.length) * 100) : 0;

  function toggleCompleted(id: string, checked: boolean) {
    const next = checked ? Array.from(new Set([...completed, id])) : completed.filter(item => item !== id);
    setCompleted(next);
    persist(plan, next);
  }

  return (
    <main id="showcase" className="ds-md-doc" lang={locale}>
      <ConfigProvider locale={english ? cedarEnUS : cedarZhCN}>
        <div className="showcase-hub">
          <section className="showcase-hub__hero">
            <p className="showcase-hub__eyebrow">CEDAR × MAPLE / LIVE SHOWCASE</p>
            <h1 className="ds-md-heading ds-md-h1">
              {english ? "Features and scenarios" : "特色与场景"}
            </h1>
            <p className="showcase-hub__lead">
              {english
                ? "One design language, from a single field to complete business workflows."
                : "同一套设计语言，从一个字段到完整业务流程。"}
            </p>
            <p>
              {english
                ? "Explore how Cedar React components solve real desktop engineering problems across cross-platform forms, theming, async selection, data workbenches, and resource scheduling—each with guided steps, live outcomes, and full TSX source."
                : "从跨端交互、业务表单、主题定制到数据联动与排期调度，直观体验组件如何解决真实工程问题。每个专题均提供操作步骤、可见结果与完整 TSX 源码。"}
            </p>
            <div className="showcase-hub__actions">
              <a className="ds-md-link" data-docs-link href={docsHref(showcaseStrengthsRoute, locale)}>
                {english ? "System features →" : "体系特色 →"}
              </a>
              <a className="ds-md-link" data-docs-link href={docsHref(practicesRoute, locale)}>
                {english ? "Business scenarios (11) →" : "业务场景模板 (11) →"}
              </a>
              <a className="ds-md-link" data-docs-link href={docsHref(showcaseComponentsRoute, locale)}>
                {english ? "Component comparisons →" : "逐组件对照 →"}
              </a>
              <a
                className="ds-md-link"
                href={`${getMapleReactBase()}/${locale}/`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {english ? "Maple Mobile React ↗" : "移动端 Maple React ↗"}
              </a>
            </div>
            <dl className="showcase-hub__metrics">
              <div>
                <dt>{english ? "Components" : "组件入口"}</dt>
                <dd>{localizedComponentPages.length}</dd>
              </div>
              <div>
                <dt>{english ? "Categories" : "能力分类"}</dt>
                <dd>{navigation.groups.length}</dd>
              </div>
              <div>
                <dt>{english ? "Page Templates" : "业务页面模板"}</dt>
                <dd>11</dd>
              </div>
              <div>
                <dt>{english ? "Scenario Guides" : "场景专题"}</dt>
                <dd>{scenarioTopics.length}</dd>
              </div>
            </dl>
          </section>

          <section className="showcase-hub__plan" aria-labelledby="presentation-plan">
            <p className="showcase-hub__eyebrow">PRESENTATION ROUTE</p>
            <h2 id="presentation-plan" className="ds-md-heading ds-md-h2" style={{ marginTop: 6 }}>
              {english ? "Choose a walkthrough route" : "选择演示与体验路线"}
            </h2>
            <p>
              {english
                ? "Pick a time budget, try the interactive demos on each card, and check off completed topics. Progress is saved in sessionStorage for this browser tab."
                : "选择一条体验路线，按卡片步骤操作交互示例并勾选“已体验”。进度会保存在当前浏览器会话中。"}
            </p>
            <RadioGroup
              value={plan}
              variant="enclosed"
              size="sm"
              aria-label={english ? "Walkthrough duration" : "演示时长"}
              options={plans.map(item => ({ label: item.label, value: item.id }))}
              onChange={val => {
                if (val === "quick" || val === "standard" || val === "deep") {
                  setPlan(val);
                  persist(val, completed);
                }
              }}
            />
            <div className="showcase-hub__progress">
              <div style={{ width: 160 }}>
                <Progress percent={percent} showText={false} aria-label={english ? "Walkthrough progress" : "演示进度"} />
              </div>
              <span role="status">
                {english
                  ? `${doneCount} / ${selectedTopics.length} topics completed`
                  : `已体验 ${doneCount} / ${selectedTopics.length} 个专题`}
              </span>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setCompleted([]);
                  setQuery("");
                  persist(plan, []);
                }}
              >
                {english ? "Reset progress" : "重新开始"}
              </Button>
            </div>
            {nextTopic ? (
              <a className="ds-md-link showcase-hub__next" data-docs-link href={docsHref(nextTopic.route, locale)}>
                {doneCount > 0
                  ? english
                    ? `Continue next: ${nextTopic.en.title} →`
                    : `继续下一站：${nextTopic.zh.title} →`
                  : english
                    ? `Start walkthrough: ${nextTopic.en.title} →`
                    : `开始体验：${nextTopic.zh.title} →`}
              </a>
            ) : (
              <p role="status">
                {english
                  ? "Route completed! Switch to the full 15-minute tour or explore component-by-component comparisons."
                  : "当前路线已完成！可切换“15 分钟 · 全面体验”或进入逐组件对照继续探索。"}
              </p>
            )}
          </section>

          <section aria-labelledby="scenario-library">
            <div className="showcase-hub__section-title">
              <h2 id="scenario-library" className="ds-md-heading ds-md-h2" style={{ margin: 0, borderBottom: 0 }}>
                {english ? "Scenarios & Interactive Verification" : "场景专题与交互验证"}
              </h2>
              <div className="showcase-hub__search">
                <span>{english ? "Filter scenarios" : "查找场景"}</span>
                <Input
                  value={query}
                  editMode="direct"
                  clearable
                  onChange={val => setQuery(val ?? "")}
                  placeholder={english ? "e.g. Popup, failure, theme, Table" : "例如：Popup、失败、主题、Table"}
                />
              </div>
            </div>
            <div className="showcase-hub__grid">
              {filteredTopics.map(topic => {
                const copy = english ? topic.en : topic.zh;
                const index = scenarioTopics.indexOf(topic) + 1;
                const isDone = completed.includes(topic.id);
                return (
                  <article key={topic.id} className="showcase-hub__card">
                    <div className="showcase-hub__card-top">
                      <span>
                        0{index} / {topic.minutes} {english ? "min" : "分钟"}
                      </span>
                      <Checkbox
                        checked={isDone}
                        aria-label={english ? `Completed ${copy.title}` : `已体验${copy.title}`}
                        onChange={checked => toggleCompleted(topic.id, checked === true)}
                      >
                        {english ? "Completed" : "已体验"}
                      </Checkbox>
                    </div>
                    <h3>
                      <a className="ds-md-link" data-docs-link href={docsHref(topic.route, locale)}>
                        {copy.title} ↗
                      </a>
                    </h3>
                    <p>{copy.summary}</p>
                    <span className="showcase-hub__tags">{topic.tags}</span>
                    <ol>
                      {copy.steps.map(step => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <div className="showcase-hub__result">
                      <strong>{english ? "Observable outcome" : "看得见的结果"}</strong>
                      <p>{copy.result}</p>
                    </div>
                    <div style={{ marginTop: "auto" }}>
                      <a className="ds-md-link" data-docs-link href={docsHref(topic.route, locale)}>
                        {english ? "Open scenario & source →" : "打开场景与源码 →"}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
            {!filteredTopics.length && (
              <p role="status">
                {english
                  ? "No matching scenarios. Clear the search box or switch to the 15-minute full tour."
                  : "没有匹配的场景。请清空搜索词，或切换到“15 分钟 · 全面体验”查看全部专题。"}
              </p>
            )}
          </section>

          <section className="showcase-hub__closing">
            <h2 className="ds-md-heading ds-md-h2" style={{ marginTop: 0 }}>
              {english ? "Explore Every Component in Detail" : "继续查看逐组件示例索引"}
            </h2>
            <p>
              {english
                ? "Inspect all desktop component categories, chapter topics, and live interactive examples side by side."
                : "按分类检索全部桌面端组件的章节主题与现有可运行示例，直达对应组件源码与 API 文档。"}
            </p>
            <a className="ds-md-link" data-docs-link href={docsHref(showcaseComponentsRoute, locale)}>
              {english ? "Open component comparisons →" : "查看逐组件功能与示例索引 →"}
            </a>
          </section>
        </div>
      </ConfigProvider>
    </main>
  );
}

function PlatformComparisonView({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  const demoPath = `../src/form/__demos__/FormPlatformPresentation.${locale}.tsx`;
  const mapleFormUrl = `${getMapleReactBase()}/${locale}/components/form/`;

  return (
    <>
      <h2 id="cross-platform-comparison" className="ds-md-heading ds-md-h2">
        {english ? "One Task, Two Platform Ergonomics" : "同一个任务，两种端侧交互"}
      </h2>
      <div className="platform-comparison">
        <section aria-label={english ? "Cedar desktop inline editing" : "Cedar 桌面端就近编辑"}>
          <h3 className="ds-md-heading ds-md-h3" style={{ marginTop: 0 }}>
            {english ? "Cedar Desktop: Inline Field Editing" : "Cedar 桌面端：当前位置就近编辑"}
          </h3>
          <p>
            {english
              ? "Select, date, and time fields open anchored panels right next to the control."
              : "选择、日期与时间字段在控件附近展开浮层面板，配合鼠标与键盘快速录入。"}
          </p>
          <div className="example-card">
            <LocalizedExample path={demoPath} locale={locale} />
          </div>
        </section>
        <section aria-label={english ? "Maple mobile popup editing" : "Maple 移动端弹层编辑"}>
          <h3 className="ds-md-heading ds-md-h3" style={{ marginTop: 0 }}>
            {english ? "Maple Mobile: Draft-Isolated Popup Editing" : "Maple 移动端：Popup 弹层草稿编辑"}
          </h3>
          <p>
            {english
              ? "On mobile touch screens, selection and temporal fields open bottom-sheet Popups that isolate draft edits until confirmed."
              : "在移动端触控屏上，选择与日期时间字段通过底部 Popup 承接草稿，点击确认前不覆盖已提交模型。"}
          </p>
          <div className="example-card">
            <p>
              {english
                ? "Maple React shares the same Form, Select, Date, and Time value contracts with editMode=\"popup\" enabled for touch ergonomics."
                : "Maple React 与 Cedar React 共享同一套 Form、Select、Date、Time 受控值契约，并为触控场景默认启用 editMode=\"popup\"。"}
            </p>
            <p style={{ marginBottom: 0 }}>
              <a className="ds-md-link" href={mapleFormUrl} target="_blank" rel="noopener noreferrer">
                {english ? "Open Maple Mobile Form Demo ↗" : "打开 Maple 移动端表单示例 ↗"}
              </a>
            </p>
          </div>
        </section>
      </div>
    </>
  );
}

function ComponentComparisonView({ english }: { english: boolean }) {
  const locale = english ? "en-US" : "zh-CN";
  const catalog = useMemo(() => parseComponentCatalogSummary(english), [english]);
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const [limit, setLimit] = useState(16);

  const totalDemos = useMemo(() => catalog.reduce((sum, item) => sum + item.demos.length, 0), [catalog]);
  const groupOptions = useMemo(
    () => [
      { label: english ? "All categories" : "全部分类", value: "all" },
      ...navigation.groups.map(g => ({
        label: english ? g.en : g.label,
        value: g.id,
      })),
    ],
    [english],
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return catalog.filter(item => {
      if (group !== "all" && item.group !== group) return false;
      if (!term) return true;
      const haystack = [
        item.id,
        item.displayName,
        item.groupLabel,
        ...item.chapters,
        ...item.demos.map(d => d.title),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [catalog, group, query]);

  const visible = filtered.slice(0, limit);

  return (
    <section aria-labelledby="component-catalog-comparison">
      <h2 id="component-catalog-comparison" className="ds-md-heading ds-md-h2">
        {english ? "Interactive Component & Demo Directory" : "组件功能与交互示例检索"}
      </h2>
      <div className="comparison-summary">
        <span>
          <strong>{catalog.length}</strong>
          {english ? "Component entries" : "个组件入口"}
        </span>
        <span>
          <strong>{navigation.groups.length}</strong>
          {english ? "Functional categories" : "个能力分类"}
        </span>
        <span>
          <strong>{totalDemos}</strong>
          {english ? "Runnable TSX examples" : "个可运行 TSX 示例"}
        </span>
      </div>

      <div className="comparison-filters" role="search" aria-label={english ? "Filter components" : "筛选组件"}>
        <label style={{ flex: "2 1 260px" }}>
          <span>{english ? "Search component or scenario" : "搜索组件或示例场景"}</span>
          <Input
            value={query}
            editMode="direct"
            clearable
            onChange={val => {
              setQuery(val ?? "");
              setLimit(16);
            }}
            placeholder={
              english
                ? "e.g. Select, virtual scroll, readPretty, column"
                : "例如：Select、虚拟滚动、阅读态、列管理"
            }
          />
        </label>
        <label>
          <span>{english ? "Category" : "组件分类"}</span>
          <Select
            value={group}
            editMode="direct"
            options={groupOptions}
            onChange={val => {
              setGroup(typeof val === "string" && val ? val : "all");
              setLimit(16);
            }}
          />
        </label>
      </div>

      <p role="status" style={{ fontSize: 13, color: "var(--site-muted)" }}>
        {english
          ? `Showing ${visible.length} of ${filtered.length} matching components.`
          : `找到 ${filtered.length} 个匹配组件，当前展示 ${visible.length} 个。`}
      </p>

      {!filtered.length && (
        <div className="example-card">
          <p>{english ? "No components match the current filter." : "没有匹配的组件，请调整关键词或分类筛选。"}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setQuery("");
              setGroup("all");
              setLimit(16);
            }}
          >
            {english ? "Reset filters" : "重置筛选"}
          </Button>
        </div>
      )}

      {visible.map(item => (
        <article key={item.id} className="comparison-card">
          <header>
            <div>
              <span style={{ fontSize: 12, color: "var(--site-muted)" }}>{item.groupLabel}</span>
              <h3 className="ds-md-heading ds-md-h3" style={{ margin: "4px 0 0" }}>
                <a className="ds-md-link" data-docs-link href={docsHref(item.route, locale)}>
                  {item.displayName} ↗
                </a>
              </h3>
            </div>
            <span style={{ fontSize: 12, color: "var(--site-muted)" }}>
              {english ? `${item.demos.length} live demos` : `${item.demos.length} 个交互示例`}
            </span>
          </header>
          {item.chapters.length > 0 && (
            <p style={{ fontSize: 13, color: "var(--site-muted)", margin: "8px 0" }}>
              {english ? "Chapters: " : "章节主题："}
              {item.chapters.join(english ? " · " : "、")}
            </p>
          )}
          {item.demos.length > 0 && (
            <div className="comparison-demo-links">
              {item.demos.slice(0, 6).map((demo, idx) => (
                <a key={`${demo.title}-${idx}`} className="ds-md-link" data-docs-link href={docsHref(item.route, locale)}>
                  {demo.title}
                </a>
              ))}
              {item.demos.length > 6 && (
                <a className="ds-md-link" data-docs-link href={docsHref(item.route, locale)}>
                  {english ? `View all ${item.demos.length} demos →` : `查看全部 ${item.demos.length} 个示例 →`}
                </a>
              )}
            </div>
          )}
        </article>
      ))}

      {visible.length < filtered.length && (
        <div style={{ marginTop: 16 }}>
          <Button variant="outline" onClick={() => setLimit(prev => prev + 16)}>
            {english
              ? `Show more (${filtered.length - visible.length} remaining)`
              : `继续展示（剩余 ${filtered.length - visible.length} 个）`}
          </Button>
        </div>
      )}
    </section>
  );
}

export function ShowcaseOutline({
  english,
  route,
  activeId,
}: {
  english: boolean;
  route: string;
  activeId?: string;
}) {
  if (route === showcaseRoute) {
    return (
      <>
        <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
        <a href="#presentation-plan" className={activeId === "presentation-plan" ? "active" : undefined}>
          {english ? "Choose a walkthrough route" : "选择演示与体验路线"}
        </a>
        <a href="#scenario-library" className={activeId === "scenario-library" ? "active" : undefined}>
          {english ? "Scenarios & Verification" : "场景专题与交互验证"}
        </a>
      </>
    );
  }
  const entry = scenarioMarkdownPages[route];
  if (!entry) return null;
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      {route === showcaseCrossPlatformRoute && (
        <a
          href="#cross-platform-comparison"
          className={activeId === "cross-platform-comparison" ? "active" : undefined}
        >
          {english ? "One Task, Two Platform Ergonomics" : "同一个任务，两种端侧交互"}
        </a>
      )}
      {route === showcaseComponentsRoute && (
        <a
          href="#component-catalog-comparison"
          className={activeId === "component-catalog-comparison" ? "active" : undefined}
        >
          {english ? "Component & Demo Directory" : "组件功能与交互示例检索"}
        </a>
      )}
      <ComponentApiOutline
        page={entry.id}
        english={english}
        activeId={activeId}
        reference={english ? entry.enMd : entry.zhMd}
      />
    </>
  );
}

export function ShowcasePage({ english, route }: { english: boolean; route: string }) {
  if (route === showcaseRoute || !Object.hasOwn(scenarioMarkdownPages, route)) {
    return <ShowcaseOverviewView english={english} />;
  }
  const locale = english ? "en-US" : "zh-CN";
  const entry = scenarioMarkdownPages[route];
  const lead = english ? entry.enLead : entry.zhLead;

  return (
    <main id={entry.id} className="ds-md-doc" lang={locale}>
      <h1 className="ds-md-heading ds-md-h1">{english ? entry.enTitle : entry.zhTitle}</h1>
      {lead && <p>{lead}</p>}
      <ConfigProvider locale={english ? cedarEnUS : cedarZhCN}>
        {route === showcaseCrossPlatformRoute && <PlatformComparisonView english={english} />}
        {route === showcaseComponentsRoute && <ComponentComparisonView english={english} />}
        <ComponentApi
          page={entry.id}
          english={english}
          reference={english ? entry.enMd : entry.zhMd}
          renderDemo={(src, key) => (
            <div className="example-card" key={`demo-${key}`}>
              <LocalizedExample path={src} locale={locale} />
            </div>
          )}
        />
      </ConfigProvider>
    </main>
  );
}
