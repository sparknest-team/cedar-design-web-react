import { useState } from "react";

const actions = [
  { value: "copy", label: "复制链接" },
  { value: "archive", label: "归档" },
];

export default function ChooseMenuTrigger() {
  const [trigger, setTrigger] = useState<"click" | "hover" | "focus">("click");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="触发方式"
        value={trigger}
        options={[
          { label: "点击", value: "click" },
          { label: "悬停", value: "hover" },
          { label: "聚焦", value: "focus" },
        ]}
        onValueChange={next => {
          if (next === "click" || next === "hover" || next === "focus") setTrigger(next);
        }}
      />
      <CMenu key={trigger} trigger={trigger} options={actions}>
        <CButton>文件操作</CButton>
      </CMenu>
    </div>
  );
}
