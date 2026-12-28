import { useState } from "react";
import type {
  SchedulerEventTemplate,
  SchedulerEvent,
} from "@cedar-design/ui-react/scheduler";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
const resources = [
  { id: "design", label: "林夏 · 设计" },
  { id: "frontend", label: "陈舟 · 前端" },
  { id: "backend", label: "许然 · 后端" },
];
const cards: SchedulerEventTemplate[] = [
  {
    title: "需求评审",
    description: "确认目标和验收标准",
    duration: 60,
    metadata: { taskId: "review" },
  },
  {
    title: "客户沟通",
    description: "记录反馈与后续安排",
    duration: 30,
    metadata: { taskId: "call" },
  },
  {
    title: "专注工作",
    description: "预留不被打扰的时段",
    duration: 90,
    metadata: { taskId: "focus" },
  },
];
export default function TemplateCards() {
  const [events, setEvents] = useState<readonly SchedulerEvent[]>([]);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CScheduler
        value={events}
        onValueChange={setEvents}
        resources={resources}
        defaultDate="2026-09-09"
        renderSidebarExtra={({ startDrag, cancelDrag, disabled }) => (
          <>
            <strong>自定义卡片</strong>
            <p>拖到右侧日期或时间格，确认后新增。卡片可重复使用。</p>
            {cards.map((card) => (
              <CButton
                className="scheduler-template-card"
                key={card.title}
                draggable={!disabled}
                disabled={disabled}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  padding: 12,
                  textAlign: "left",
                  border: "1px solid var(--c-sys-color-border-default)",
                  borderRadius: 8,
                  color: "var(--c-sys-color-content-primary)",
                  background: "var(--c-sys-color-surface-default)",
                  cursor: disabled ? "not-allowed" : "grab",
                  opacity: disabled ? 0.5 : undefined,
                }}
                onDragStart={(event) => startDrag(card, event)}
                onDragEnd={cancelDrag}
              >
                <strong>{card.title}</strong>
                <span style={{ color: "var(--c-sys-color-content-secondary)" }}>
                  {card.description} · {card.duration} 分钟
                </span>
              </CButton>
            ))}
          </>
        )}
      />
    </CConfigProvider>
  );
}
