import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const dateFormat = new Intl.DateTimeFormat("en-US", {year: "numeric", month: "short", day: "numeric"});

export default function CalendarControlled() {
  const [value, setValue] = useState(() => new Date(2024, 1, 29));
  const [lastSelection, setLastSelection] = useState("");
  const [lastPanel, setLastPanel] = useState("");
  const [allowSelect, setAllowSelect] = useState(true);

  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{display: "flex", flexWrap: "wrap", gap: 12}}>
        <button type="button" onClick={() => setValue(new Date(2024, 5, 3))}>
          Set to June 3, 2024
        </button>
        <label>
          <input type="checkbox" checked={allowSelect} onChange={event => setAllowSelect(event.target.checked)} />
          Allow selecting dates
        </label>
      </div>
      <CCalendar aria-label="Controlled calendar" panel panelWidth={320} style={{maxWidth: "100%"}}
        value={value} allowSelect={allowSelect}
        onChange={next => { setValue(next); setLastSelection(dateFormat.format(next)); }}
        onPanelChange={next => setLastPanel(dateFormat.format(next))} />
      <p>Selected value <output aria-label="Selected value">{dateFormat.format(value)}</output></p>
      <p>Selection event <output aria-label="Selection event">{lastSelection || "—"}</output></p>
      <p>Panel event <output aria-label="Panel event">{lastPanel || "—"}</output></p>
    </CConfigProvider>
  );
}
