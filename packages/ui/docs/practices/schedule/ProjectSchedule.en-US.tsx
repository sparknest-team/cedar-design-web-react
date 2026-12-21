import { useMemo, useState } from "react";
import { Message, type SchedulerEvent } from "@cedar-design/ui-react";

interface TaggedEvent extends SchedulerEvent {
  category: "inspect" | "upgrade";
}

const initialEvents: TaggedEvent[] = [
  {
    id: "ev-1",
    category: "inspect",
    title: "[Inspection] Hongqiao Swap Station · Liam",
    start: "2026-12-21T09:30:00",
    end: "2026-12-21T11:30:00",
  },
  {
    id: "ev-2",
    category: "upgrade",
    title: "[Firmware] Jiading Supercharge Cluster · Maya",
    start: "2026-12-21T14:00:00",
    end: "2026-12-21T16:00:00",
  },
  {
    id: "ev-3",
    category: "inspect",
    title: "[Safety Audit] Suzhou Industrial Station · Noah",
    start: "2026-12-22T10:00:00",
    end: "2026-12-22T12:00:00",
  },
];

export default function ProjectSchedule() {
  const [events, setEvents] = useState<TaggedEvent[]>(initialEvents);
  const [filterType, setFilterType] = useState<"all" | "inspect" | "upgrade">("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [draft, setDraft] = useState({
    station: "Future Sci-Tech Hub",
    category: "inspect" as "inspect" | "upgrade",
    owner: "Liam",
    slot: "09:00-11:00",
  });

  const visibleEvents = useMemo(
    () => (filterType === "all" ? events : events.filter((e) => e.category === filterType)),
    [events, filterType],
  );

  function addSchedule() {
    if (!draft.station.trim()) return;
    const [startHm, endHm] = draft.slot.split("-");
    const prefix = draft.category === "inspect" ? "[Inspection] " : "[Firmware] ";
    setEvents((prev) => [
      ...prev,
      {
        id: `ev-${prev.length + 1}`,
        category: draft.category,
        title: `${prefix}${draft.station} · ${draft.owner}`,
        start: `2026-12-21T${startHm}:00`,
        end: `2026-12-21T${endHm}:00`,
      },
    ]);
    setDialogOpen(false);
    Message.success("Inspection shift added to calendar");
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="Inspection Planning & Shift Calendar"
        subtitle="Coordinate field maintenance and firmware rollout windows visually on Scheduler"
        extra={
          <CSpace wrap>
            <CRadioGroup
              aria-label="Schedule layer filter"
              variant="enclosed"
              value={filterType}
              options={[
                { label: "All Shifts", value: "all" },
                { label: "Inspections", value: "inspect" },
                { label: "Firmware", value: "upgrade" },
              ]}
              onValueChange={(val) => setFilterType(val as typeof filterType)}
            />
            <CButton status="primary" variant="default" onClick={() => setDialogOpen(true)}>
              New Shift
            </CButton>
          </CSpace>
        }
      />

      <CCard>
        <CScheduler
          value={visibleEvents}
          defaultDate="2026-12-21"
          onValueChange={(next) => setEvents(next as TaggedEvent[])}
        />
      </CCard>

      <CDialog
        open={dialogOpen}
        title="Schedule Inspection Shift"
        onOpenChange={setDialogOpen}
        onConfirm={addSchedule}
      >
        <CForm layout="vertical">
          <CFormItem label="Target Station" required>
            <CInput
              aria-label="Target Station"
              value={draft.station}
              onValueChange={(val) => setDraft({ ...draft, station: val ?? "" })}
            />
          </CFormItem>
          <CFormItem label="Shift Category">
            <CRadioGroup
              aria-label="Shift Category"
              variant="enclosed"
              value={draft.category}
              options={[
                { label: "Electrical Inspection", value: "inspect" },
                { label: "Firmware Rollout", value: "upgrade" },
              ]}
              onValueChange={(val) => setDraft({ ...draft, category: val as "inspect" | "upgrade" })}
            />
          </CFormItem>
          <CFormItem label="Assigned Engineer">
            <CRadioGroup
              aria-label="Assigned Engineer"
              variant="enclosed"
              value={draft.owner}
              options={["Liam", "Maya", "Noah"]}
              onValueChange={(val) => setDraft({ ...draft, owner: String(val) })}
            />
          </CFormItem>
          <CFormItem label="Time Slot (2026-12-21)">
            <CRadioGroup
              aria-label="Time Slot"
              variant="enclosed"
              value={draft.slot}
              options={[
                { label: "09:00 - 11:00", value: "09:00-11:00" },
                { label: "13:30 - 15:30", value: "13:30-15:30" },
                { label: "16:30 - 18:30", value: "16:30-18:30" },
              ]}
              onValueChange={(val) => setDraft({ ...draft, slot: String(val) })}
            />
          </CFormItem>
        </CForm>
      </CDialog>
    </CSpace>
  );
}
