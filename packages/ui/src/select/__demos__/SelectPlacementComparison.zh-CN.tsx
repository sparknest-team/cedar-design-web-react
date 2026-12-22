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
        {open ? "关闭面板" : "打开面板"}
      </CButton>
      <CSelect
        editMode="direct"
        open={open}
        onOpenChange={setOpen}
        options={options}
        triggerProps={triggerOptions}
        aria-label="透传配置示例"
      />
      <p role="status">
        顶层 open：{String(open)}；嵌套配置：向上展开并调整偏移。
      </p>
    </CSpace>
  );
}
