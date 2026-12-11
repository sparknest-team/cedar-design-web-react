import { useState } from "react";

export default function SelectOpenTarget() {
  const [target, setTarget] = useState<"field" | "icon">("icon");
  const [editable, setEditable] = useState(true);
  const [value, setValue] = useState("a");
  return (
    <CSpace direction="column" align="stretch">
      <CRadioGroup
        value={target}
        onValueChange={(next) => setTarget(next === "field" ? "field" : "icon")}
        options={[
          { label: "整个字段", value: "field" },
          { label: "仅右侧图标", value: "icon" },
        ]}
      />
      <label>
        <CSwitch
          value={editable}
          onValueChange={(next) => setEditable(next === true)}
        />{" "}
        允许编辑 / 搜索
      </label>
      <CFormItem layout="vertical" hideLabel>
        <CSelect
          value={value}
          onValueChange={(next) =>
            setValue(typeof next === "string" ? next : "")
          }
          editMode="direct"
          openTriggerTarget={target}
          filterable={editable}
          options={[
            { value: "a", label: "Alpha" },
            { value: "b", label: "Beta" },
          ]}
          aria-label="触发范围示例"
        />
      </CFormItem>
      <p>关闭编辑后，可以复制已有文本；仅图标模式下编辑不会展开。</p>
    </CSpace>
  );
}
