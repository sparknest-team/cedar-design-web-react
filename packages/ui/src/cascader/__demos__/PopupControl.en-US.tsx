import { useState } from "react";

const regions = [{
  value: "east",
  label: "East region",
  children: [
    { value: "port", label: "Port depot" },
    { value: "hub", label: "Central depot" },
  ],
}];

export default function PopupControl() {
  const [open, setOpen] = useState(false);
  const [placement, setPlacement] = useState<"top-start" | "bottom-start">("bottom-start");

  return <div style={{ display: "grid", gap: 12 }}>
    <CSpace wrap size={8}>
      <span>Popup placement</span>
      <CRadioGroup aria-label="Popup placement" variant="enclosed" value={placement}
        options={[{ label: "Below", value: "bottom-start" }, { label: "Above", value: "top-start" }]}
        onChange={next => setPlacement(next === "top-start" ? "top-start" : "bottom-start")} />
    </CSpace>
    <CCascader editMode="direct" aria-label="Open from icon" placeholder="Open from icon" options={regions} defaultValue="port"
      openTriggerTarget="icon" open={open} onOpenChange={setOpen}
      triggerProps={{ placement, popupOffset: 8 }} />
    <CButton disabled={!open} onClick={() => setOpen(false)}>Close region picker</CButton>
  </div>;
}
