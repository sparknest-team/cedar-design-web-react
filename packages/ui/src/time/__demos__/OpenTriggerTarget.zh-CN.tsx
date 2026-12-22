import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<TimeModelValue>("09:30:00");

  return (
    <CSpace direction="column">
      <CRadioGroup
        aria-label="面板打开区域"
        value={target}
        onValueChange={(next) => setTarget(next === "field" ? "field" : "icon")}
        options={[
          { label: "整个字段", value: "field" },
          { label: "仅右侧图标", value: "icon" },
        ]}
      />
      <label style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
        <CSwitch aria-label="允许编辑 / 搜索" value={editable} onValueChange={(next) => setEditable(next === true)} />
        <span>允许编辑 / 搜索</span>
      </label>
      <CTime
        aria-label="选择时间"
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
        value={value}
        onValueChange={setValue}
      />
      <p>关闭编辑后，可以复制已有文本；仅图标模式下编辑不会展开。</p>
    </CSpace>
  );
}
