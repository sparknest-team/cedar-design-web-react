import { useState, type ReactNode } from "react";
import { DemoSource } from "@sparknest/ui-doc-preview-react";
import {
  alarmPracticeRoute,
  approvalPracticeRoute,
  cardPracticeRoute,
  dashboardPracticeRoute,
  detailPracticeRoute,
  docsHref,
  formPracticeRoute,
  listPracticeRoute,
  practicesRoute,
  resultPracticeRoute,
  schedulePracticeRoute,
  strategyPracticeRoute,
  warehousePracticeRoute,
} from "./doc-routes";

import EnglishDashboard from "./practices/dashboard/ProjectDashboard.en-US";
import ChineseDashboard from "./practices/dashboard/ProjectDashboard.zh-CN";
import englishDashboardSource from "./practices/dashboard/ProjectDashboard.en-US.tsx?raw";
import chineseDashboardSource from "./practices/dashboard/ProjectDashboard.zh-CN.tsx?raw";
import englishDashboardGuide from "./practices/dashboard/guide.en-US.md?raw";
import chineseDashboardGuide from "./practices/dashboard/guide.zh-CN.md?raw";

import EnglishList from "./practices/list/ProjectList.en-US";
import ChineseList from "./practices/list/ProjectList.zh-CN";
import englishListSource from "./practices/list/ProjectList.en-US.tsx?raw";
import chineseListSource from "./practices/list/ProjectList.zh-CN.tsx?raw";
import englishListGuide from "./practices/list/guide.en-US.md?raw";
import chineseListGuide from "./practices/list/guide.zh-CN.md?raw";

import EnglishCards from "./practices/card/ProjectCards.en-US";
import ChineseCards from "./practices/card/ProjectCards.zh-CN";
import englishCardsSource from "./practices/card/ProjectCards.en-US.tsx?raw";
import chineseCardsSource from "./practices/card/ProjectCards.zh-CN.tsx?raw";
import englishCardsGuide from "./practices/card/guide.en-US.md?raw";
import chineseCardsGuide from "./practices/card/guide.zh-CN.md?raw";

import EnglishDetail from "./practices/detail/ProjectDetail.en-US";
import ChineseDetail from "./practices/detail/ProjectDetail.zh-CN";
import englishDetailSource from "./practices/detail/ProjectDetail.en-US.tsx?raw";
import chineseDetailSource from "./practices/detail/ProjectDetail.zh-CN.tsx?raw";
import englishDetailGuide from "./practices/detail/guide.en-US.md?raw";
import chineseDetailGuide from "./practices/detail/guide.zh-CN.md?raw";

import EnglishForm from "./practices/form/ProjectApplication.en-US";
import ChineseForm from "./practices/form/ProjectApplication.zh-CN";
import englishFormSource from "./practices/form/ProjectApplication.en-US.tsx?raw";
import chineseFormSource from "./practices/form/ProjectApplication.zh-CN.tsx?raw";
import englishFormGuide from "./practices/form/guide.en-US.md?raw";
import chineseFormGuide from "./practices/form/guide.zh-CN.md?raw";

import EnglishResult from "./practices/result/ProjectResult.en-US";
import ChineseResult from "./practices/result/ProjectResult.zh-CN";
import englishResultSource from "./practices/result/ProjectResult.en-US.tsx?raw";
import chineseResultSource from "./practices/result/ProjectResult.zh-CN.tsx?raw";
import englishResultGuide from "./practices/result/guide.en-US.md?raw";
import chineseResultGuide from "./practices/result/guide.zh-CN.md?raw";

import EnglishAlarm from "./practices/alarm/ProjectAlarm.en-US";
import ChineseAlarm from "./practices/alarm/ProjectAlarm.zh-CN";
import englishAlarmSource from "./practices/alarm/ProjectAlarm.en-US.tsx?raw";
import chineseAlarmSource from "./practices/alarm/ProjectAlarm.zh-CN.tsx?raw";
import englishAlarmGuide from "./practices/alarm/guide.en-US.md?raw";
import chineseAlarmGuide from "./practices/alarm/guide.zh-CN.md?raw";

import EnglishApproval from "./practices/approval/ProjectApproval.en-US";
import ChineseApproval from "./practices/approval/ProjectApproval.zh-CN";
import englishApprovalSource from "./practices/approval/ProjectApproval.en-US.tsx?raw";
import chineseApprovalSource from "./practices/approval/ProjectApproval.zh-CN.tsx?raw";
import englishApprovalGuide from "./practices/approval/guide.en-US.md?raw";
import chineseApprovalGuide from "./practices/approval/guide.zh-CN.md?raw";

import EnglishWarehouse from "./practices/warehouse/ProjectWarehouse.en-US";
import ChineseWarehouse from "./practices/warehouse/ProjectWarehouse.zh-CN";
import englishWarehouseSource from "./practices/warehouse/ProjectWarehouse.en-US.tsx?raw";
import chineseWarehouseSource from "./practices/warehouse/ProjectWarehouse.zh-CN.tsx?raw";
import englishWarehouseGuide from "./practices/warehouse/guide.en-US.md?raw";
import chineseWarehouseGuide from "./practices/warehouse/guide.zh-CN.md?raw";

import EnglishStrategy from "./practices/strategy/ProjectStrategy.en-US";
import ChineseStrategy from "./practices/strategy/ProjectStrategy.zh-CN";
import englishStrategySource from "./practices/strategy/ProjectStrategy.en-US.tsx?raw";
import chineseStrategySource from "./practices/strategy/ProjectStrategy.zh-CN.tsx?raw";
import englishStrategyGuide from "./practices/strategy/guide.en-US.md?raw";
import chineseStrategyGuide from "./practices/strategy/guide.zh-CN.md?raw";

import EnglishSchedule from "./practices/schedule/ProjectSchedule.en-US";
import ChineseSchedule from "./practices/schedule/ProjectSchedule.zh-CN";
import englishScheduleSource from "./practices/schedule/ProjectSchedule.en-US.tsx?raw";
import chineseScheduleSource from "./practices/schedule/ProjectSchedule.zh-CN.tsx?raw";
import englishScheduleGuide from "./practices/schedule/guide.en-US.md?raw";
import chineseScheduleGuide from "./practices/schedule/guide.zh-CN.md?raw";

type PracticeCategory = "base" | "domain";

interface LocaleExample {
  demo: any;
  guide: string;
  source: string;
  title: string;
  summary: string;
  components: string[];
}

const examples: Record<string, { category: PracticeCategory; "en-US": LocaleExample; "zh-CN": LocaleExample }> = {
  [dashboardPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishDashboard,
      guide: englishDashboardGuide,
      source: englishDashboardSource,
      title: "Operations dashboard",
      summary: "Synchronized regional KPIs, status composition bars, and shift action queues with direct closure.",
      components: ["Statistic", "ProgressGroup", "Section"],
    },
    "zh-CN": {
      demo: ChineseDashboard,
      guide: chineseDashboardGuide,
      source: chineseDashboardSource,
      title: "工作台看板",
      summary: "KPI 指标联动、各业务线执行进度与待办告警直达处置。",
      components: ["Statistic", "ProgressGroup", "Section"],
    },
  },
  [listPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishList,
      guide: englishListGuide,
      source: englishListSource,
      title: "Query list",
      summary: "FilterForm search, multi-row batch actions, custom column visibility, CSV export, and drawer quick-edit.",
      components: ["FilterForm", "Table", "TableColumnManager"],
    },
    "zh-CN": {
      demo: ChineseList,
      guide: chineseListGuide,
      source: chineseListSource,
      title: "查询列表页",
      summary: "FilterForm 折叠筛选、多选批量操作、列管理与抽屉快编。",
      components: ["FilterForm", "Table", "TableColumnManager"],
    },
  },
  [cardPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishCards,
      guide: englishCardsGuide,
      source: englishCardsSource,
      title: "Resource cards",
      summary: "Station and gateway status card grid, controlled tag overflow folding, and quick drawer power tuning.",
      components: ["Card", "OverflowList", "Drawer"],
    },
    "zh-CN": {
      demo: ChineseCards,
      guide: chineseCardsGuide,
      source: chineseCardsSource,
      title: "资源卡片页",
      summary: "场站/设备状态卡片网格、标签溢出折叠与单卡快捷巡检。",
      components: ["Card", "OverflowList", "Drawer"],
    },
  },
  [detailPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishDetail,
      guide: englishDetailGuide,
      source: englishDetailSource,
      title: "Business detail",
      summary: "Object header status and primary actions, lifecycle steps, grouped metadata, and audit trail.",
      components: ["PageHeader", "Descriptions", "Timeline"],
    },
    "zh-CN": {
      demo: ChineseDetail,
      guide: chineseDetailGuide,
      source: chineseDetailSource,
      title: "业务详情页",
      summary: "对象头部状态与主操作、生命周期步骤、分组描述与审计轨迹。",
      components: ["PageHeader", "Descriptions", "Timeline"],
    },
  },
  [formPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishForm,
      guide: englishFormGuide,
      source: englishFormSource,
      title: "Multi-step project form",
      summary: "Staged validation, owner and date range pickers, local draft recovery, and submit retry.",
      components: ["Steps", "Form", "PeopleSelect", "DateRange"],
    },
    "zh-CN": {
      demo: ChineseForm,
      guide: chineseFormGuide,
      source: chineseFormSource,
      title: "分步表单页",
      summary: "分步校验、人员与周期选择、本地草稿恢复及提交确认重试。",
      components: ["Steps", "Form", "PeopleSelect", "DateRange"],
    },
  },
  [resultPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishResult,
      guide: englishResultGuide,
      source: englishResultSource,
      title: "Results and recovery",
      summary: "Submission receipts, 403 permission guidance, 500 error retries, 404 fallback, and empty filter recovery.",
      components: ["Result", "Empty"],
    },
    "zh-CN": {
      demo: ChineseResult,
      guide: chineseResultGuide,
      source: chineseResultSource,
      title: "结果与异常页",
      summary: "提交成功反馈、403 无权限引导、服务异常重试与空结果恢复。",
      components: ["Result", "Empty"],
    },
  },
  [alarmPracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishAlarm,
      guide: englishAlarmGuide,
      source: englishAlarmSource,
      title: "Alarms and tickets",
      summary: "Severity-graded alarm console, drawer-based engineer dispatch, and end-to-end resolution timeline.",
      components: ["Alert", "Table", "Drawer", "PeopleSelect"],
    },
    "zh-CN": {
      demo: ChineseAlarm,
      guide: chineseAlarmGuide,
      source: chineseAlarmSource,
      title: "告警与工单运维",
      summary: "分级告警监控台、抽屉式工单指派转派与全链路处置时间线。",
      components: ["Alert", "Table", "Drawer", "PeopleSelect"],
    },
  },
  [approvalPracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishApproval,
      guide: englishApprovalGuide,
      source: englishApprovalSource,
      title: "Approvals and workflows",
      summary: "Pending and processed queue tabs, Split master-detail order review, workflow steps, and decision notes.",
      components: ["Tabs", "Split", "Steps", "Descriptions"],
    },
    "zh-CN": {
      demo: ChineseApproval,
      guide: chineseApprovalGuide,
      source: chineseApprovalSource,
      title: "审批与流程流转",
      summary: "待办/已办视图切换、Split 主从单据核对、节点进度与审批意见。",
      components: ["Tabs", "Split", "Steps", "Descriptions"],
    },
  },
  [warehousePracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishWarehouse,
      guide: englishWarehouseGuide,
      source: englishWarehouseSource,
      title: "Warehouse and asset flow",
      summary: "In-stock and in-transit KPIs, spare-part stock ledger, new transfer orders, and attachment uploads.",
      components: ["Statistic", "Tabs", "Table", "Upload"],
    },
    "zh-CN": {
      demo: ChineseWarehouse,
      guide: chineseWarehouseGuide,
      source: chineseWarehouseSource,
      title: "仓配与资产流转",
      summary: "在库/在途资产统计、备件库存台账、新建调拨流转单与附件上传。",
      components: ["Statistic", "Tabs", "Table", "Upload"],
    },
  },
  [strategyPracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishStrategy,
      guide: englishStrategyGuide,
      source: englishStrategySource,
      title: "Category tree and policy config",
      summary: "Resizable left-tree / right-table linkage, inline rule switches, and threshold parameter drawer.",
      components: ["Split", "Tree", "Switch", "Drawer"],
    },
    "zh-CN": {
      demo: ChineseStrategy,
      guide: chineseStrategyGuide,
      source: chineseStrategySource,
      title: "树形分类与策略配置",
      summary: "可拖拽左树右表联动、规则行内启停开关与阈值参数抽屉配置。",
      components: ["Split", "Tree", "Switch", "Drawer"],
    },
  },
  [schedulePracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishSchedule,
      guide: englishScheduleGuide,
      source: englishScheduleSource,
      title: "Inspection scheduling",
      summary: "Visual calendar shift view, layer filtering, and quick inspection task assignment dialog.",
      components: ["Scheduler", "Dialog", "PeopleSelect"],
    },
    "zh-CN": {
      demo: ChineseSchedule,
      guide: chineseScheduleGuide,
      source: chineseScheduleSource,
      title: "巡检计划与排期",
      summary: "可视化日历排班视图、班组筛选及巡检任务快捷排期指派。",
      components: ["Scheduler", "Dialog", "PeopleSelect"],
    },
  },
};

function renderInline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={index} className="ds-md-code">{part.slice(1, -1)}</code>;
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function renderGuideBlocks(markdown: string) {
  const blocks = markdown.trim().split(/\n\n+/).slice(1);
  return blocks.map((block, index) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={index} id={`practice-section-${index}`} className="ds-md-heading ds-md-h2">
          {trimmed.slice(3)}
        </h2>
      );
    }
    if (trimmed.startsWith("|")) {
      const rows = trimmed
        .split("\n")
        .map((row) => row.trim())
        .filter((row) => row.startsWith("|") && !/^\|[\s-|]+\|$/.test(row))
        .map((row) =>
          row
            .slice(1, -1)
            .split("|")
            .map((cell) => cell.trim()),
        );
      const [head, ...body] = rows;
      if (!head) return null;
      return (
        <div key={index} className="component-api-table">
          <table className="ds-md-table">
            <thead>
              <tr>
                {head.map((cell, cellIndex) => (
                  <th key={cellIndex}>{renderInline(cell)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {body.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{renderInline(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    if (/^\d+\.\s/.test(trimmed)) {
      const items = trimmed.split("\n").map((line) => line.replace(/^\d+\.\s+/, ""));
      return (
        <ol key={index}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ol>
      );
    }
    if (trimmed.startsWith("- ")) {
      const items = trimmed.split("\n").map((line) => line.replace(/^-\s+/, ""));
      return (
        <ul key={index}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ul>
      );
    }
    return <p key={index}>{renderInline(trimmed)}</p>;
  });
}

export function PracticesOutline({
  english,
  route,
  activeId,
}: {
  english: boolean;
  route: string;
  activeId?: string;
}) {
  const language = english ? "en-US" : "zh-CN";
  const example = Object.hasOwn(examples, route) ? examples[route][language] : undefined;
  if (!example) return null;
  const headings = example.guide
    .trim()
    .split(/\n\n+/)
    .slice(1)
    .flatMap((block, index) => {
      const trimmed = block.trim();
      return trimmed.startsWith("## ") ? [{ id: `practice-section-${index}`, title: trimmed.slice(3) }] : [];
    });
  if (!headings.length) return null;
  return (
    <>
      <p className="toc-title">{english ? "On this page" : "本页目录"}</p>
      {headings.map((heading) => (
        <a key={heading.id} href={"#" + heading.id} className={activeId === heading.id ? "active" : undefined}>
          {heading.title}
        </a>
      ))}
    </>
  );
}

export function PracticesPage({ english, route }: { english: boolean; route: string }) {
  const language = english ? "en-US" : "zh-CN";
  const [filter, setFilter] = useState<"all" | PracticeCategory>("all");
  const path = Object.hasOwn(examples, route) ? route : undefined;
  const example = path ? examples[path][language] : undefined;

  if (!example || !path) {
    const entries = Object.entries(examples).filter(([, item]) => filter === "all" || item.category === filter);
    return (
      <main className="ds-md-doc" lang={language}>
        <h1 className="ds-md-heading ds-md-h1">{english ? "Business Scenarios & Best Practices" : "业务场景与最佳实践"}</h1>
        <p>
          {english
            ? "11 high-frequency enterprise and operations page patterns (6 core base patterns + 5 domain workflows) built exclusively with idiomatic Cedar React components."
            : "基于真实中后台与运维业务提炼的 11 类高频页面范式（6 类通用基础场景 + 5 类核心业务场景），全部采用 Cedar React 最新组件体系构建。"}
        </p>
        <div style={{ marginBottom: 16, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {([
            { value: "all", label: english ? "All Scenarios (11)" : "全部场景 (11)" },
            { value: "base", label: english ? "Core Base (6)" : "通用基础场景 (6)" },
            { value: "domain", label: english ? "Domain Workflows (5)" : "核心业务场景 (5)" },
          ] as const).map((tab) => (
            <button
              key={tab.value}
              type="button"
              className="drawer-tool-pill"
              aria-pressed={filter === tab.value}
              onClick={() => setFilter(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 16,
            marginBottom: 24,
          }}
        >
          {entries.map(([url, details]) => {
            const item = details[language];
            return (
              <div
                key={url}
                style={{
                  border: "1px solid var(--c-color-border-default, rgba(128,128,128,0.22))",
                  borderRadius: 12,
                  padding: 16,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 12,
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <a className="ds-md-link" data-docs-link href={docsHref(url, language)} style={{ fontWeight: 600, fontSize: 16 }}>
                      {item.title}
                    </a>
                    <span style={{ fontSize: 12, opacity: 0.72 }}>
                      {details.category === "base" ? (english ? "Base" : "通用基础") : (english ? "Domain" : "核心业务")}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: 13, opacity: 0.85 }}>{item.summary}</p>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {item.components.map((comp) => (
                    <code key={comp} className="ds-md-code" style={{ fontSize: 12 }}>
                      {comp}
                    </code>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <h2 className="ds-md-heading ds-md-h2">{english ? "Core Design Principles" : "核心设计准则"}</h2>
        {english ? (
          <ol>
            <li>
              <strong>Prefer high-level semantic components</strong>: Use <code className="ds-md-code">FilterForm</code> for query bars,{" "}
              <code className="ds-md-code">Section</code> / <code className="ds-md-code">Paper</code> for content regions, <code className="ds-md-code">Split</code> for resizable panes,{" "}
              <code className="ds-md-code">PeopleSelect</code> for assignees, and <code className="ds-md-code">Scheduler</code> for calendar shifts.
            </li>
            <li>
              <strong>Clear overlay boundaries</strong>: Use <code className="ds-md-code">Dialog</code> for lightweight 1-3 field confirmations
              or single-step forms; use <code className="ds-md-code">Drawer</code> for multi-section forms, timelines, or contextual dispatch.
            </li>
            <li>
              <strong>Complete state loops</strong>: Explicitly cover empty filters (<code className="ds-md-code">Empty</code>), secondary
              confirmations (<code className="ds-md-code">Popconfirm</code>), and 403 / failure recovery (<code className="ds-md-code">Result</code>).
            </li>
            <li>
              <strong>Shared desktop & mobile mental model</strong>: Share the same 11 scenario categories and semantic
              statuses with Maple mobile while optimizing desktop views for batch governance and multi-dimensional setup.
            </li>
          </ol>
        ) : (
          <ol>
            <li>
              <strong>优先使用高阶语义组件</strong>：筛选栏统一使用 <code className="ds-md-code">FilterForm</code>，内容分区使用{" "}
              <code className="ds-md-code">Section</code> / <code className="ds-md-code">Paper</code>，左右分栏使用 <code className="ds-md-code">Split</code>，人员指派使用{" "}
              <code className="ds-md-code">PeopleSelect</code>，排班排期使用 <code className="ds-md-code">Scheduler</code>，避免手写繁琐布局。
            </li>
            <li>
              <strong>浮层边界清晰</strong>：3 个字段以内的轻量确认或单步录入用 <code className="ds-md-code">Dialog</code>
              ；含多分组表单、流转时间线或关联明细的上下文处置统一用 <code className="ds-md-code">Drawer</code>。
            </li>
            <li>
              <strong>状态闭环完备</strong>：列表、详情与表单均需显式覆盖筛选空态（<code className="ds-md-code">Empty</code>）、提交防重、二次确认（
              <code className="ds-md-code">Popconfirm</code>）及 403/失败恢复（<code className="ds-md-code">Result</code>）。
            </li>
            <li>
              <strong>双端同源心智</strong>：与移动端 Maple 共享同一套 11 类业务场景分类与语义状态，桌面端聚焦批量治理与多维配置，移动端聚焦现场处置与触控流转。
            </li>
          </ol>
        )}
      </main>
    );
  }

  const projectHref = (page: string, id: string) => docsHref(page, language) + "?" + new URLSearchParams({ project: id });
  const detailHref = (id: string) => projectHref(detailPracticeRoute, id);
  const routeKey = language + window.location.search;
  const Demo = example.demo;

  function renderExample() {
    switch (path) {
      case formPracticeRoute: {
        const FormDemo = examples[path][language].demo;
        return (
          <FormDemo
            key={routeKey}
            detailHref={detailHref}
            resultHref={(id: string) => projectHref(resultPracticeRoute, id)}
          />
        );
      }
      case detailPracticeRoute: {
        const DetailDemo = examples[path][language].demo;
        return <DetailDemo key={routeKey} listHref={docsHref(listPracticeRoute, language)} />;
      }
      case resultPracticeRoute: {
        const ResultDemo = examples[path][language].demo;
        return (
          <ResultDemo
            key={routeKey}
            detailHref={detailHref}
            listHref={docsHref(listPracticeRoute, language)}
            formHref={docsHref(formPracticeRoute, language)}
            dashboardHref={docsHref(dashboardPracticeRoute, language)}
          />
        );
      }
      case dashboardPracticeRoute:
      case cardPracticeRoute:
      case listPracticeRoute: {
        const LinkedDemo = examples[path][language].demo;
        return <LinkedDemo key={routeKey} detailHref={detailHref} />;
      }
      default:
        return <Demo key={routeKey} />;
    }
  }

  return (
    <main className="ds-md-doc" lang={language}>
      <h1 className="ds-md-heading ds-md-h1">{example.title}</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
        <a className="ds-md-link" data-docs-link href={docsHref(practicesRoute, language)}>
          {english ? "All Scenarios" : "全部场景"}
        </a>
        {Object.entries(examples)
          .filter(([url]) => url !== path)
          .map(([url, details]) => (
            <a key={url} className="ds-md-link" data-docs-link href={docsHref(url, language)}>
              {details[language].title}
            </a>
          ))}
      </div>
      {renderGuideBlocks(example.guide)}
      <section className="example-card">
        {renderExample()}
        <DemoSource locale={language} source={example.source} collapsible />
      </section>
    </main>
  );
}
