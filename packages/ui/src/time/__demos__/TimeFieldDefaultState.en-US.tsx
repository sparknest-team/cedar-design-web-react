import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

const popupProps = { clickOutsideToClose: false };

export default function TimeFieldDefaultState() {
  const [readOnly, setReadOnly] = useState(false);
  const [time, setTime] = useState<TimeValue>("09:00");
  const [visible, setVisible] = useState(false);
  const [closeRequests, setCloseRequests] = useState(0);

  return (
    <CSpace direction="column" size={12} style={{ maxWidth: 650 }}>
      <CSpace wrap align="center">
        <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>Read only</CCheckbox>
        <CButton variant="outline" disabled={readOnly} onClick={() => setVisible((open) => !open)}>
          {visible ? "Close controlled panel" : "Open controlled panel"}
        </CButton>
      </CSpace>
      <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))" }}>
        <section aria-label="Uncontrolled time">
          <p>Use defaultValue for the initial uncontrolled time.</p>
          <CTime aria-label="Uncontrolled time" editMode="direct" defaultValue="09:00" format="HH:mm"
            readOnly={readOnly} clearable popupProps={popupProps}
            onOpenChange={(next) => { if (!next) setCloseRequests((count) => count + 1); }} />
          <p>Close requests: <output>{closeRequests}</output></p>
        </section>
        <section aria-label="Controlled time">
          <p>The parent owns both the time value and the panel state.</p>
          <CTime aria-label="Controlled time" editMode="direct" value={time} onValueChange={setTime} format="HH:mm"
            open={visible} onOpenChange={setVisible} readOnly={readOnly} clearable popupProps={popupProps} />
          <p>Committed time and panel state: <output>{String(time ?? "undefined")} / {visible ? "open" : "closed"}</output></p>
        </section>
      </div>
    </CSpace>
  );
}
