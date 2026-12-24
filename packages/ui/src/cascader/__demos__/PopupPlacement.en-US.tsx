import { useState } from "react";
import type { CascaderTriggerOptions } from "@cedar-design/ui-react/cascader";

const triggerOptions: CascaderTriggerOptions = {
  placement: "top-start",
  popupOffset: 8,
  popupContainer: false,
};

const options = [
  {
    value: "fruit",
    label: "Fruit",
    children: [{ value: "apple", label: "Apple" }],
  },
];

export default function PopupPlacement() {
  const [open, setOpen] = useState(false);
  return (
    <CSpace direction="column">
      <CButton onClick={() => setOpen((current) => !current)}>{open ? "Close panel" : "Open panel"}</CButton>
      <CCascader
        editMode="direct"
        options={options}
        open={open}
        onOpenChange={setOpen}
        triggerProps={triggerOptions}
        aria-label="Popup placement"
      />
      <p role="status">Top level open: {String(open)}; Nested settings: open upwards with an offset.</p>
    </CSpace>
  );
}
