import { useState } from "react";

const data = [
  {
    value: "trunk-0",
    label: "主干 0-0",
    children: [
      { value: "leaf-1", label: "叶子 0-0-1" },
      { value: "leaf-2", label: "叶子 0-0-2" },
    ],
  },
];

export default function OpenTriggerTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState<string | number | null>("leaf-1");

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
        <CSwitch aria-label="允许编辑 / 搜索" value={editable} onValueChange={(next) => setEditable(next === true)} />
        <span>允许编辑 / 搜索</span>
      </CSpace>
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
      <p style={{ margin: 0 }}>关闭编辑后，可以复制已有文本；仅图标模式下编辑不会展开。</p>
    </CSpace>
  );
}
