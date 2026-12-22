import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { useState, useRef } from "react";
import type {
  SchedulerInstance,
  SchedulerRulePolicy,
  SchedulerEvent,
} from "@cedar-design/ui-react/scheduler";
const resources = [{ id: "device", label: "Lab equipment", capacity: 1 }];
const initialEvents: SchedulerEvent[] = [0, 1].map((i) => ({
  id: `load${i}`,
  title: `Task ${i + 1}`,
  start: "2026-09-22T09:00:00",
  end: "2026-09-22T10:00:00",
  resourceIds: ["device"],
  resourceDetails: {
    device: { units: 0.5, role: i ? "Collaboration" : "Owner" },
  },
}));
export default function SchedulerAssignmentLoad() {
  const scheduler = useRef<SchedulerInstance>(null),
    sequence = useRef(2);
  const [events, setEvents] =
      useState<readonly SchedulerEvent[]>(initialEvents),
    [policy, setPolicy] = useState<SchedulerRulePolicy>({});
  function add() {
    const first = events[0];
    if (!first) return;
    const id = sequence.current++;
    void scheduler.current?.change({
      type: "create",
      event: { ...first, id: "load" + id, title: "Task" + " " + (id + 1) },
    });
  }
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Set occupancy and role for each event. Two events each use 0.5 events
          exactly fill capacity 1; Add an assignment to compare the blocking and
          warning policies. Edit assignments in Details. Resource headers show
          peak daily load.
        </CAlert>
        <CSpace wrap align="center">
          <CRadioGroup
            variant="enclosed"
            size="sm"
            aria-label="Overload policy"
            value={policy.capacity === "warn" ? "warn" : "block"}
            options={[
              { label: "Block when over capacity", value: "block" },
              { label: "Warn when over capacity", value: "warn" },
            ]}
            onValueChange={(next) =>
              setPolicy(next === "warn" ? { capacity: "warn" } : {})
            }
          />
          <CButton size="sm" onClick={add}>Add 0.5 Occupied</CButton>
        </CSpace>
        <CScheduler
          ref={scheduler}
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-22"
          defaultMode="resource-timeline"
          defaultScale="hour"
          resources={resources}
          rulePolicy={policy}
          showAssignmentDetails
          showResourceLoad
          history
        />
      </CSpace>
    </CConfigProvider>
  );
}
