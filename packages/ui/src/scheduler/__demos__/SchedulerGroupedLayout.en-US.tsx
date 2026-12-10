import { useState } from "react";
import type {
  SchedulerEvent,
  SchedulerEventLayout,
} from "@cedar-design/ui-react/scheduler";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

function makeEvents(today: Date): SchedulerEvent[] {
  function at(hour: number) {
    const date = new Date(today);
    date.setHours(hour, 0, 0, 0);
    return date;
  }
  return [
    {
      id: "a",
      title: "Stage one",
      start: at(9),
      end: at(11),
      metadata: { reference: "A" },
    },
    {
      id: "b",
      title: "Stage two",
      start: at(11),
      end: at(13),
      metadata: { reference: "A" },
    },
    { id: "c", title: "Standalone event", start: at(10), end: at(12) },
    {
      id: "d",
      title: "Stage after interval",
      start: at(15),
      end: at(16),
      metadata: { reference: "A" },
    },
  ];
}
const customLayout: SchedulerEventLayout = ({ column, columns }) => {
  const left = (column * 0.9) / columns;
  return {
    left,
    width: Math.min(Math.max(0.45, 1 - 0.1 * columns), 0.9 - left),
  };
};
export default function SchedulerGroupedLayout() {
  const [today] = useState(() => new Date());
  const [events, setEvents] = useState<readonly SchedulerEvent[]>(() =>
    makeEvents(today),
  );
  const [grouped, setGrouped] = useState(true),
    [custom, setCustom] = useState(false);
  const displayEvents = events.map((event) => ({
    ...event,
    layoutGroupId:
      grouped && typeof event.metadata?.reference === "string"
        ? event.metadata.reference
        : undefined,
  }));
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Groups share a layout position. Business links are stored in metadata,
          Changing one block leaves the rest of the group unchanged.
        </CAlert>
        <CSpace>
          <CCheckbox
            checked={grouped}
            onValueChange={(v) => setGrouped(v === true)}
          >
            Consecutive events form a layout group.
          </CCheckbox>
          <CCheckbox
            checked={custom}
            onValueChange={(v) => setCustom(v === true)}
          >
            Custom horizontal spacing
          </CCheckbox>
        </CSpace>
        <CScheduler
          value={displayEvents}
          onValueChange={setEvents}
          defaultDate={today}
          defaultMode="day"
          eventLayout={custom ? customLayout : "stack"}
          showSidebar={false}
          startHour={8}
          endHour={17}
          renderEvent={(event) => (
            <>
              <strong>{event.title}</strong>
              {typeof event.metadata?.reference === "string" && (
                <div>Link: {event.metadata.reference}</div>
              )}
            </>
          )}
        />
      </CSpace>
    </CConfigProvider>
  );
}
