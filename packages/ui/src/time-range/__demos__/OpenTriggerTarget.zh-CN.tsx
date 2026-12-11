import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<TimeRangeModelValue>(["09:30", "17:30"]);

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
      <CTimeRange
        placeholder={["开始", "结束"]}
        editMode="direct"
        openTriggerTarget={target}
        inputEditable={editable}
        value={value}
        onValueChange={setValue}
        clearable={false}
        format="HH:mm"
      />
      <p>关闭编辑后，可以选中并复制已有文本；仅图标模式下点击输入区不会展开面板，仍可点图标或按向下方向键打开。</p>
    </CSpace>
  );
}
