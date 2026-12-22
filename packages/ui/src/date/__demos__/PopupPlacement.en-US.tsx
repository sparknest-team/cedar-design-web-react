import { useState } from "react";
import type { DatePopupOptions } from "@cedar-design/ui-react/date";

const popupOptions: DatePopupOptions = {
  placement: "top-start",
  popupTranslate: [0, -8],
  popupContainer: false,
};

export default function PopupPlacement() {
  const [open, setOpen] = useState(false);

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CButton onClick={() => setOpen((prev) => !prev)}>
        {open ? "Close panel" : "Open panel"}
      </CButton>
      <CDate
        editMode="direct"
        open={open}
        onOpenChange={setOpen}
        popupProps={popupOptions}
        aria-label="Popup placement"
      />
      <p role="status">Open: {String(open)}. The popup opens above the field with an offset.</p>
    </CSpace>
  );
}
