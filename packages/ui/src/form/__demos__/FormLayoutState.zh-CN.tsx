import { useState } from "react";
import type { FormFieldEditMode, FormContentAlign, FormLayout } from "@cedar-design/ui-react/form";

const layoutOptions = [
  { label: "vertical", value: "vertical" },
  { label: "horizontal", value: "horizontal" },
  { label: "inline", value: "inline" },
];

const itemLayoutOptions = [
  { label: "继承表单", value: "inherit" },
  ...layoutOptions,
];

const modeOptions = [
  { label: "直接编辑", value: "direct" },
  { label: "单击编辑", value: "click" },
  { label: "双击编辑", value: "dblclick" },
];

const contentAlignOptions = (["start", "center", "end"] as const).map(value => ({
  label: value,
  value,
}));

const layoutDescriptions: Record<FormLayout, string> = {
  vertical: "标签在上、控件在下，每个字段单独一行。",
  horizontal: "标签在左、控件在右，每个字段单独一行。",
  inline: "字段依次横向排列，空间不足时换行。",
};

const modeDescriptions: Record<FormFieldEditMode | "readPretty", string> = {
  direct: "直接在表单中编辑字段值。",
  click: "单击字段值进入编辑弹层，确认后保存。",
  dblclick: "双击字段值进入编辑弹层，确认后保存。",
  readPretty: "以纯文字展示已保存的值，观察与标签的对齐及长文字换行。",
};

const inlineItemCss = `
.layout-comparison-form .c-form-item-layout-inline {
  width: min(100%, 22rem);
  margin-inline-end: 0;
}
`;

export default function FormLayoutState() {
  const [layout, setLayout] = useState<FormLayout>("horizontal");
  const [itemLayout, setItemLayout] = useState<FormLayout | "inherit">("inherit");
  const [mode, setMode] = useState<FormFieldEditMode>("direct");
  const [readPretty, setReadPretty] = useState(false);
  const [contentAlign, setContentAlign] = useState<FormContentAlign>("start");
  const [model, setModel] = useState({
    name: "林晓",
    department: "产品设计",
    notes: "每周三同步进度，确认后更新本周安排。",
  });

  return (
    <CSpace direction="column" align="stretch" size={16}>
      <style>{inlineItemCss}</style>
      <CForm layout="vertical" editMode="direct">
        <CFormItem label="表单布局">
          <CRadioGroup
            aria-label="表单布局"
            options={layoutOptions}
            variant="enclosed"
            size="sm"
            value={layout}
            onValueChange={next => {
              if (next === "vertical" || next === "horizontal" || next === "inline") setLayout(next);
            }}
          />
        </CFormItem>
        <CFormItem label="备注单项布局">
          <CRadioGroup
            aria-label="备注单项布局"
            options={itemLayoutOptions}
            size="sm"
            value={itemLayout}
            onValueChange={next => {
              if (next === "inherit" || next === "vertical" || next === "horizontal" || next === "inline") {
                setItemLayout(next);
              }
            }}
          />
        </CFormItem>
        <CFormItem label="编辑模式 editMode">
          <CRadioGroup
            aria-label="编辑模式 editMode"
            options={modeOptions}
            variant="enclosed"
            size="sm"
            value={mode}
            onValueChange={next => {
              if (next === "direct" || next === "click" || next === "dblclick") setMode(next);
            }}
          />
        </CFormItem>
        <CFormItem label="内容对齐 contentAlign">
          <CRadioGroup
            aria-label="内容对齐 contentAlign"
            options={contentAlignOptions}
            variant="enclosed"
            size="sm"
            value={contentAlign}
            onValueChange={next => {
              if (next === "start" || next === "center" || next === "end") {
                setContentAlign(next);
              }
            }}
          />
        </CFormItem>
        <CFormItem label="纯阅读 readPretty">
          <CCheckbox checked={readPretty} onValueChange={next => setReadPretty(next === true)}>
            readPretty
          </CCheckbox>
        </CFormItem>
      </CForm>
      <p style={{ margin: 0, overflowWrap: "anywhere" }}>
        组合切换表单布局与 direct / click / dblclick 编辑方式，并独立开关 readPretty；通过 contentAlign 切换内容起点、居中、终点对齐；备注还可单独设置布局。
        <br />
        {layoutDescriptions[layout]}
        <br />
        {modeDescriptions[readPretty ? "readPretty" : mode]}
      </p>
      <CForm
        className="layout-comparison-form"
        model={model}
        layout={layout}
        contentAlign={contentAlign}
        editMode={mode}
        readPretty={readPretty}
        labelAlign="start"
        labelColFlex="6rem"
        onModelChange={next => setModel({
          name: String(next.name ?? ""),
          department: String(next.department ?? ""),
          notes: String(next.notes ?? ""),
        })}
      >
        <CFormItem field="name" label="姓名" required>
          <CInput
            value={model.name}
            placeholder="请输入"
            onValueChange={name => setModel(previous => ({ ...previous, name: name ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="department" label="部门">
          <CInput
            value={model.department}
            placeholder="请输入"
            onValueChange={department => setModel(previous => ({ ...previous, department: department ?? "" }))}
          />
        </CFormItem>
        <CFormItem
          field="notes"
          label="备注"
          layout={itemLayout === "inherit" ? undefined : itemLayout}
          help="切换布局后，帮助文字仍显示在控件下方。"
        >
          <CInput
            value={model.notes}
            placeholder="请输入"
            onValueChange={notes => setModel(previous => ({ ...previous, notes: notes ?? "" }))}
          />
        </CFormItem>
      </CForm>
      <p role="status" style={{ margin: 0, overflowWrap: "anywhere" }}>
        当前数据：{JSON.stringify(model)}
      </p>
    </CSpace>
  );
}
