import { useState } from "react";

const data = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta" },
];

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<string | number | null>("a");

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
      <label>
        <CSwitch aria-label="允许编辑 / 搜索" value={editable} onValueChange={(next) => setEditable(next === true)} /> 允许编辑 / 搜索
      </label>
      <CTreeSelect
        aria-label="选择节点"
        editMode="direct"
        data={data}
        openTriggerTarget={target}
        filterable={editable}
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string" || typeof next === "number" || next === null) setValue(next);
        }}
      />
      <p>关闭编辑后，可以复制已有文本；仅图标模式下编辑不会展开。</p>
    </CSpace>
  );
}
