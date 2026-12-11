import { useState } from "react";
import type { SelectTriggerOptions } from "@cedar-design/ui-react/select";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const depots = [{ value: "north", label: "North depot" }, { value: "south", label: "South depot" }];

export default function SelectPassthrough() {
  const [open, setOpen] = useState(false);
  const [inline, setInline] = useState(true);
  const [target, setTarget] = useState<HTMLDivElement | null>(null);
  const triggerProps: SelectTriggerOptions = {
    placement: "top-start",
    popupOffset: 8,
    popupContainer: target ?? false,
    autoFitPosition: false,
    autoFitPopupWidth: false,
    popupStyle: { width: 272 },
    clickOutsideToClose: false,
  };
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 8, maxWidth: 380 }}>
        <div ref={setTarget} />
        <CSelect editMode="direct" aria-label="Select with popup configuration" options={depots} open={open} onOpenChange={setOpen}
          popupContainer={inline ? false : undefined} autoFitPopupWidth triggerProps={triggerProps}
          style={{ maxWidth: 210 }} />
        <label>
          <input type="checkbox" checked={inline} onChange={event => setInline(event.currentTarget.checked)} /> {"Mount next to the field"}
        </label>
        <button type="button" onClick={() => setOpen(previous => !previous)}>{open ? "Close the menu" : "Open the menu"}</button>
        <output>{open ? "Menu open" : "Menu closed"}</output>
      </div>
    </CConfigProvider>
  );
}
