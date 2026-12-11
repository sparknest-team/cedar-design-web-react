import { useId, useState } from "react";

const popupProps = {
  placement: "top-start" as const,
  popupTranslate: [0, -8] as [number, number],
  popupContainer: false as const,
};

export default function PopupPlacement() {
  const [open, setOpen] = useState(false);
  const noteId = useId();
  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap align="center">
        <CButton aria-describedby={noteId} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Close panel" : "Open panel"}
        </CButton>
        <CDate
          aria-label="Delivery date"
          placeholder="Delivery date"
          defaultValue="2026-12-04"
          editMode="direct"
          open={open}
          onOpenChange={setOpen}
          popupProps={popupProps}
        />
      </CSpace>
      <p id={noteId}>When there is enough space, the panel opens 8 pixels above the field and mounts inside this example.</p>
      <p role="status">Top-level open: {String(open)}; nested options position the popup above with an offset.</p>
    </CSpace>
  );
}
