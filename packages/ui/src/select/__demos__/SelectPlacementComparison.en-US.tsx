import { useState } from "react";
import type { SelectTriggerOptions } from "@cedar-design/ui-react/select";

const triggerOptions: SelectTriggerOptions = {
  placement: "top-start",
  popupOffset: 8,
  popupContainer: false,
};

const options = [
  { value: "USER_A", label: "Apple" },
  { value: "USER_B", label: "Banana" },
];

export default function SelectPlacementComparison() {
  const [open, setOpen] = useState(false);
  return (
    <CSpace direction="column">
      <CButton onClick={() => setOpen((current) => !current)}>
        {open ? "Close panel" : "Open panel"}
      </CButton>
      <CSelect
        editMode="direct"
        open={open}
        onOpenChange={setOpen}
        options={options}
        triggerProps={triggerOptions}
        aria-label="Popup placement"
      />
      <p role="status">
        Top level open: {String(open)}; Nested settings: open upwards with an
        offset.
      </p>
    </CSpace>
  );
}
