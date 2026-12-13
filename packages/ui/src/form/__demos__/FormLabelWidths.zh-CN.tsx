import { useState } from "react";

const choices = [
  { label: "自动测量", value: "auto" },
  { label: "响应式栅格", value: "columns" },
  { label: "固定宽度", value: "fixed" },
];

export default function FormLabelWidths() {
  const [mode, setMode] = useState<"auto" | "columns" | "fixed">("auto");
  const [showExtra, setShowExtra] = useState(true);
  const [customLabel, setCustomLabel] = useState("");
  const [model, setModel] = useState({ name: "", department: "", contact: "" });

  return (
    <div style={{ display: "grid", gap: 12, minWidth: 0, maxWidth: "100%" }}>
      <CRadioGroup
        aria-label="标签宽度方案"
        options={choices}
        value={mode}
        onValueChange={next => {
          if (next === "auto" || next === "columns" || next === "fixed") setMode(next);
        }}
      />
      <p style={{ margin: 0, overflowWrap: "anywhere" }}>
        切换标签宽度方案，输入数据保持不变。栅格在 576px 以下上下排列；固定标签为 6rem，联系方式一项覆盖为 8rem。
      </p>
      <CCheckbox checked={showExtra} onValueChange={next => setShowExtra(next === true)}>
        显示额外字段
      </CCheckbox>
      <label style={{ display: "grid", gap: 4 }}>
        修改最长标签
        <CInput
          value={customLabel}
          placeholder="联系方式"
          onValueChange={value => setCustomLabel(value ?? "")}
        />
      </label>
      <CForm
        model={model}
        layout="horizontal"
        labelAlign="start"
        autoLabelWidth={mode === "auto"}
        labelColFlex={mode === "fixed" ? "6rem" : undefined}
        labelColProps={mode === "columns" ? { span: 6, xs: 24, sm: 6 } : undefined}
        wrapperColProps={mode === "columns" ? { span: 18, xs: 24, sm: 18 } : undefined}
      >
        <CFormItem field="name" label="姓名">
          <CInput
            value={model.name}
            onValueChange={name => setModel(previous => ({ ...previous, name: name ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="department" label="部门">
          <CInput
            value={model.department}
            onValueChange={department => setModel(previous => ({ ...previous, department: department ?? "" }))}
          />
        </CFormItem>
        {showExtra && (
          <CFormItem
            field="contact"
            label={customLabel || "联系方式"}
            labelColFlex={mode === "fixed" ? "8rem" : undefined}
          >
            <CInput
              value={model.contact}
              onValueChange={contact => setModel(previous => ({ ...previous, contact: contact ?? "" }))}
            />
          </CFormItem>
        )}
      </CForm>
      <p role="status" style={{ margin: 0, overflowWrap: "anywhere" }}>
        当前数据: {JSON.stringify(model)}
      </p>
    </div>
  );
}
