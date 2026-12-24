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
    label: "水果",
    children: [{ value: "apple", label: "Apple" }],
  },
];

export default function PopupPlacement() {
  const [open, setOpen] = useState(false);
  return (
    <CSpace direction="column">
      <CButton onClick={() => setOpen((current) => !current)}>{open ? "关闭面板" : "打开面板"}</CButton>
      <CCascader
        editMode="direct"
        options={options}
        open={open}
        onOpenChange={setOpen}
        triggerProps={triggerOptions}
        aria-label="透传配置示例"
      />
      <p role="status">顶层 open：{String(open)}；嵌套配置：向上展开并调整偏移。</p>
    </CSpace>
  );
}
