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
      title: "Operations Dashboard",
      summary: "Regional KPI overview, capacity distribution, and high-priority action queue under one filter scope.",
      components: ["PageHeader", "Statistic", "ProgressGroup", "List"],
    },
    "zh-CN": {
      demo: ChineseDashboard,
      guide: chineseDashboardGuide,
      source: chineseDashboardSource,
      title: "工作台看板",
      summary: "统一筛选口径下的核心指标卡、容量构成条与高优待办队列联动。",
      components: ["PageHeader", "Statistic", "ProgressGroup", "List"],
    },
  },
  [listPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishList,
      guide: englishListGuide,
      source: englishListSource,
      title: "Query List",
      summary: "Structured FilterForm search, batch selection Table, Empty fallback, and in-context Drawer editing.",
      components: ["FilterForm", "Table", "Drawer", "Popconfirm"],
    },
    "zh-CN": {
      demo: ChineseList,
      guide: chineseListGuide,
      source: chineseListSource,
      title: "查询列表页",
      summary: "标准 FilterForm 检索、表格批量选择、空态重置与抽屉原位编辑闭环。",
      components: ["FilterForm", "Table", "Drawer", "Popconfirm"],
    },
  },
  [cardPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishCards,
      guide: englishCardsGuide,
      source: englishCardsSource,
      title: "Resource Cards",
      summary: "Responsive cluster cards with live power progress, inline online switch, and quick inspection drawer.",
      components: ["Grid", "Card", "Progress", "Switch"],
    },
    "zh-CN": {
      demo: ChineseCards,
      guide: chineseCardsGuide,
      source: chineseCardsSource,
      title: "资源卡片页",
      summary: "多列响应式场站/设备卡片网格，融合负载进度、在线启停与抽屉巡检。",
      components: ["Grid", "Card", "Progress", "Switch"],
    },
  },
  [detailPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishDetail,
      guide: englishDetailGuide,
      source: englishDetailSource,
      title: "Business Detail",
      summary: "Lifecycle Steps header, structured Descriptions archive, verification checklist, and audit Timeline.",
      components: ["Steps", "Descriptions", "Tabs", "Timeline"],
    },
    "zh-CN": {
      demo: ChineseDetail,
      guide: chineseDetailGuide,
      source: chineseDetailSource,
      title: "业务详情页",
      summary: "顶部生命周期步骤条、结构化档案描述、核验清单与审计时间线留痕。",
      components: ["Steps", "Descriptions", "Tabs", "Timeline"],
    },
  },
  [formPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishForm,
      guide: englishFormGuide,
      source: englishFormSource,
      title: "Step Form",
      summary: "3-step guided creation with local draft persistence, summary verification, and gateway retry recovery.",
      components: ["Steps", "Form", "PeopleSelect", "Result"],
    },
    "zh-CN": {
      demo: ChineseForm,
      guide: chineseFormGuide,
      source: chineseFormSource,
      title: "分步表单页",
      summary: "三步引导录入、草稿保存恢复、提交前摘要核对与异常重试闭环。",
      components: ["Steps", "Form", "PeopleSelect", "Result"],
    },
  },
  [resultPracticeRoute]: {
    category: "base",
    "en-US": {
      demo: EnglishResult,
      guide: englishResultGuide,
      source: englishResultSource,
      title: "Results & Recovery",
      summary: "Unified feedback templates for submission receipts, partial warnings, 403 permission requests, and 500 retries.",
      components: ["Result", "Alert", "Descriptions", "Tag"],
    },
    "zh-CN": {
      demo: ChineseResult,
      guide: chineseResultGuide,
      source: chineseResultSource,
      title: "结果与异常页",
      summary: "覆盖提交回执、降级预警、403 权限申请与 500 故障自愈的标准反馈页。",
      components: ["Result", "Alert", "Descriptions", "Tag"],
    },
  },
  [alarmPracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishAlarm,
      guide: englishAlarmGuide,
      source: englishAlarmSource,
      title: "Alarms & Incident Ops",
      summary: "P0/P1 severity triage table with non-disruptive Drawer dispatch, telemetry snapshot, and recovery log.",
      components: ["Alert", "Table", "Drawer", "Timeline"],
    },
    "zh-CN": {
      demo: ChineseAlarm,
      guide: chineseAlarmGuide,
      source: chineseAlarmSource,
      title: "告警与工单运维",
      summary: "P0/P1 分级监控列表配合不跳页抽屉派单、报文快照与排障时间线闭环。",
      components: ["Alert", "Table", "Drawer", "Timeline"],
    },
  },
  [approvalPracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishApproval,
      guide: englishApprovalGuide,
      source: englishApprovalSource,
      title: "Approvals & Workflow",
      summary: "Master-detail approval workbench supporting sign-off, rejection comments, and co-signer escalation.",
      components: ["List", "Steps", "Descriptions", "Dialog"],
    },
    "zh-CN": {
      demo: ChineseApproval,
      guide: chineseApprovalGuide,
      source: chineseApprovalSource,
      title: "审批与流程流转",
      summary: "左列待办队列与右侧审批单详情联动，支持通过、驳回留痕与加签转交。",
      components: ["List", "Steps", "Descriptions", "Dialog"],
    },
  },
  [warehousePracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishWarehouse,
      guide: englishWarehouseGuide,
      source: englishWarehouseSource,
      title: "Warehouse & Asset Flow",
      summary: "Spare-parts & battery asset ledger with safety stock indicators and cross-depot transfer drawer.",
      components: ["Statistic", "Table", "Progress", "Drawer"],
    },
    "zh-CN": {
      demo: ChineseWarehouse,
      guide: chineseWarehouseGuide,
      source: chineseWarehouseSource,
      title: "仓配与资产流转",
      summary: "备件与电池资产台账、安全库存水位预警及跨仓调拨出入库流水管理。",
      components: ["Statistic", "Table", "Progress", "Drawer"],
    },
  },
  [strategyPracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishStrategy,
      guide: englishStrategyGuide,
      source: englishStrategySource,
      title: "Hierarchy & Strategy",
      summary: "Resizable Split layout pairing left organization/device Tree with right scoped rule table & Drawer tuning.",
      components: ["Split", "Tree", "Table", "Switch"],
    },
    "zh-CN": {
      demo: ChineseStrategy,
      guide: chineseStrategyGuide,
      source: chineseStrategySource,
      title: "树形分类与策略配置",
      summary: "可拖拽左树右表联动架构，按层级作用域启停规则或抽屉微调阈值参数。",
      components: ["Split", "Tree", "Table", "Switch"],
    },
  },
  [schedulePracticeRoute]: {
    category: "domain",
    "en-US": {
      demo: EnglishSchedule,
      guide: englishScheduleGuide,
      source: englishScheduleSource,
      title: "Inspection Scheduling",
      summary: "Visual Scheduler timeline for station maintenance & firmware windows with conflict-aware task creation.",
      components: ["Scheduler", "RadioGroup", "Dialog", "PeopleSelect"],
    },
    "zh-CN": {
      demo: ChineseSchedule,
      guide: chineseScheduleGuide,
      source: chineseScheduleSource,
      title: "巡检计划与排期",
      summary: "基于 Scheduler 日历画布统筹场站巡检与固件维护窗口，支持图层过滤与快捷排班。",
      components: ["Scheduler", "RadioGroup", "Dialog", "PeopleSelect"],
    },
  },
};

function renderInline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={index}>{part.slice(1, -1)}</code>;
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
      {headings.map(heading => (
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
            ? "11 high-frequency enterprise web page patterns (6 core base patterns + 5 operations domain workflows) built with concise, idiomatic Cedar React components."
            : "提炼自真实中后台与运维工程的 11 类高频页面范式（6 类通用基础场景 + 5 类核心业务场景），全部采用 Cedar React 最新高阶语义组件与精简状态闭环构建。"}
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
                    <code key={comp} style={{ fontSize: 12 }}>
                      {comp}
                    </code>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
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
        return <FormDemo key={routeKey} resultHref={(id: string) => projectHref(resultPracticeRoute, id)} />;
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
