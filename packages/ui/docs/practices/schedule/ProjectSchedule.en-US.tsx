import { useMemo, useState } from "react";
import { Message, type SchedulerEvent } from "@cedar-design/ui-react";

interface TaggedEvent extends SchedulerEvent {
  category: "inspect" | "upgrade";
}

const engineers = [
  { label: "Liam", value: "Liam" },
  { label: "Noah", value: "Noah" },
  { label: "Emma", value: "Emma" },
];

const initialEvents: TaggedEvent[] = [
  {
    id: "ev-1",
    category: "inspect",
    title: "[Electrical] Hongqiao Hub · Liam",
    start: "2026-12-21T09:30:00",
    end: "2026-12-21T11:30:00",
  },
  {
    id: "ev-2",
    category: "upgrade",
    title: "[Firmware] Jiading Cluster · Emma",
    start: "2026-12-21T14:00:00",
    end: "2026-12-21T16:00:00",
  },
  {
    id: "ev-3",
    category: "inspect",
    title: "[Safety] Suzhou Park Hub · Noah",
    start: "2026-12-22T10:00:00",
    end: "2026-12-22T12:00:00",
  },
];

export default function ProjectSchedule() {
  const [filterType, setFilterType] = useState<"all" | "inspect" | "upgrade">("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [allEvents, setAllEvents] = useState<TaggedEvent[]>(initialEvents);
  const [draft, setDraft] = useState({
    station: "Hangzhou Tech Hub",
    category: "inspect" as "inspect" | "upgrade",
    owner: "Noah",
    slot: "09:00-11:00",
  });

  const visibleEvents = useMemo(
    () => (filterType === "all" ? allEvents : allEvents.filter((e) => e.category === filterType)),
    [allEvents, filterType],
  );

  function addSchedule() {
    if (!draft.station.trim()) {
      Message.warning("Please enter a target station");
      return false;
    }
    const [startHm, endHm] = draft.slot.split("-");
    const tag = draft.category === "inspect" ? "[Electrical]" : "[Firmware]";
    setAllEvents((prev) => [
      ...prev,
      {
        id: `ev-${prev.length + 1}`,
        category: draft.category,
        title: `${tag} ${draft.station} · ${draft.owner}`,
        start: `2026-12-21T${startHm}:00`,
        end: `2026-12-21T${endHm}:00`,
      },
    ]);
    Message.success("Inspection scheduled");
    return true;
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Inspection & Shift Calendar"
        subtitle="Visual maintenance scheduling powered by Scheduler"
        showBack={false}
        extra={
          <CSpace wrap>
            <CRadioGroup
              aria-label="Schedule layer filter"
              variant="enclosed"
              value={filterType}
              options={[
                { label: "All", value: "all" },
                { label: "Inspections", value: "inspect" },
                { label: "Firmware", value: "upgrade" },
              ]}
              onValueChange={(val) => setFilterType(val as typeof filterType)}
            />
            <CButton status="primary" variant="default" onClick={() => setDialogOpen(true)}>
              Schedule Task
            </CButton>
          </CSpace>
        }
      />

      <CCard>
        <CScheduler
          value={visibleEvents}
          defaultDate="2026-12-21"
          onValueChange={(next) =>
            setAllEvents((prev) =>
              filterType === "all"
                ? (next as TaggedEvent[])
                : [...prev.filter((e) => e.category !== filterType), ...(next as TaggedEvent[])],
            )
          }
        />
      </CCard>

      <CDialog
        open={dialogOpen}
        title="Schedule Inspection"
        unmountOnClose
        onOpenChange={setDialogOpen}
        beforeClose={({ action }) => (action === "confirm" ? addSchedule() : true)}
      >
        <CForm layout="vertical">
          <CFormItem label="Target Station" required>
            <CInput
              aria-label="Target Station"
              value={draft.station}
              onValueChange={(val) => setDraft({ ...draft, station: val ?? "" })}
            />
          </CFormItem>
          <CFormItem label="Task Type">
            <CSelect
              aria-label="Task Type"
              value={draft.category}
              options={[
                { label: "Field Inspection", value: "inspect" },
                { label: "Firmware Upgrade", value: "upgrade" },
              ]}
              onValueChange={(val) => setDraft({ ...draft, category: (val as "inspect" | "upgrade") ?? "inspect" })}
            />
          </CFormItem>
          <CFormItem label="Engineer">
            <CPeopleSelect
              aria-label="Engineer"
              value={draft.owner}
              options={engineers}
              onValueChange={(val) => setDraft({ ...draft, owner: String(val ?? "Noah") })}
            />
          </CFormItem>
          <CFormItem label="Time Slot (2026-12-21)">
            <CSelect
              aria-label="Time Slot"
              value={draft.slot}
              options={[
                { label: "09:00 - 11:00", value: "09:00-11:00" },
                { label: "13:30 - 15:30", value: "13:30-15:30" },
                { label: "19:00 - 21:00", value: "19:00-21:00" },
              ]}
              onValueChange={(val) => setDraft({ ...draft, slot: String(val ?? "09:00-11:00") })}
            />
          </CFormItem>
        </CForm>
      </CDialog>
    </CSpace>
  );
}
