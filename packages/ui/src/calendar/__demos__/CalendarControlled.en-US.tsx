import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const demoCopy = {
  hint: "Select a date or switch months",
  selected: "Selected",
  panel: "Panel changed to",
  external: "Set externally to",
};

const format = (date: Date) => date.toLocaleDateString("en-US");
const formatMonth = (date: Date) =>
  date.toLocaleDateString("en-US", { year: "numeric", month: "long" });

export default function CalendarControlled() {
  const [value, setValue] = useState(() => new Date());
  const [action, setAction] = useState<"selected" | "panel" | "external">();
  const [actionDate, setActionDate] = useState(() => new Date());

  function record(kind: "selected" | "panel" | "external", date: Date) {
    setAction(kind);
    setActionDate(date);
  }

  function selectToday() {
    const today = new Date();
    setValue(today);
    record("external", today);
  }

  function selectTomorrow() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setValue(tomorrow);
    record("external", tomorrow);
  }

  const lastAction = action
    ? `${demoCopy[action]} ${action === "panel" ? formatMonth(actionDate) : format(actionDate)}`
    : demoCopy.hint;

  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace wrap>
        <CButton onClick={selectToday}>Select today</CButton>
        <CButton onClick={selectTomorrow}>Select tomorrow</CButton>
      </CSpace>
      <CCalendar
        value={value}
        style={{ margin: "12px 0" }}
        onChange={(date) => {
          setValue(date);
          record("selected", date);
        }}
        onPanelChange={(date) => record("panel", date)}
      />
      <CAlert status="info">{lastAction}</CAlert>
    </CConfigProvider>
  );
}
