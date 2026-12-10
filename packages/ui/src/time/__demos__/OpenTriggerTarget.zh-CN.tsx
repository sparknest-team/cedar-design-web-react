import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<TimeValue>("09:30:00");

  return (
    <CSpace direction="column" size={12}>
      <CRadioGroup
        aria-label="面板打开区域"
        value={target}
        onValueChange={(next) => setTarget(next === "field" ? "field" : "icon")}
        options={[
          { label: "整个字段", value: "field" },
          { label: "仅右侧图标", value: "icon" },
        ]}
      />
      <CSpace align="center">
        <CSwitch aria-label="允许编辑" value={editable} onValueChange={(next) => setEditable(next === true)} />
        <span>允许编辑</span>
      </CSpace>
      <CTime
        aria-label="取件时间"
        placeholder="取件时间"
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
        value={value}
        onValueChange={setValue}
      />
      <p>关闭编辑后，可以选中并复制已有文本；仅图标模式下点击输入区不会展开面板，仍可点图标或按向下方向键打开。</p>
    </CSpace>
  );
}
