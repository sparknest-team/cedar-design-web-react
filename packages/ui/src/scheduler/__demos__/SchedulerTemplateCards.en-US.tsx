import { useState } from "react";
import type {
  SchedulerEventTemplate,
  SchedulerEvent,
} from "@cedar-design/ui-react/scheduler";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
const resources = [
  { id: "design", label: "Xia Lin · Design" },
  { id: "frontend", label: "Zhou Chen · Frontend" },
  { id: "backend", label: "Ran Xu · Backend" },
];
const cards: SchedulerEventTemplate[] = [
  {
    title: "Requirements review",
    description: "Confirm goals and acceptance criteria.",
    duration: 60,
    metadata: { taskId: "review" },
  },
  {
    title: "Customer communication",
    description: "Record feedback and next steps.",
    duration: 30,
    metadata: { taskId: "call" },
  },
  {
    title: "Focus time",
    description: "Reserve uninterrupted time.",
    duration: 90,
    metadata: { taskId: "focus" },
  },
];
export default function TemplateCards() {
  const [events, setEvents] = useState<readonly SchedulerEvent[]>([]);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CScheduler
        value={events}
        onValueChange={setEvents}
        resources={resources}
        defaultDate="2026-09-09"
        renderSidebarExtra={({ startDrag, cancelDrag, disabled }) => (
          <>
            <strong>Custom card</strong>
            <p>
              Drop onto a date or time slot on the right and confirm to create
              an event. Cards are reusable.
            </p>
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
                  {card.description} · {card.duration} minutes
                </span>
              </CButton>
            ))}
          </>
        )}
      />
    </CConfigProvider>
  );
}
