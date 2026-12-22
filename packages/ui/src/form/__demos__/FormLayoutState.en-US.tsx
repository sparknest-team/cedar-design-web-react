import { useState } from "react";
import type { FormFieldEditMode, FormContentAlign, FormLayout } from "@cedar-design/ui-react/form";

const layoutOptions = [
  { label: "vertical", value: "vertical" },
  { label: "horizontal", value: "horizontal" },
  { label: "inline", value: "inline" },
];

const itemLayoutOptions = [
  { label: "Inherit", value: "inherit" },
  ...layoutOptions,
];

const modeOptions = [
  { label: "Direct", value: "direct" },
  { label: "Single click", value: "click" },
  { label: "Double click", value: "dblclick" },
];

const contentAlignOptions = (["start", "center", "end"] as const).map(value => ({
  label: value,
  value,
}));

const layoutDescriptions: Record<FormLayout, string> = {
  vertical: "Labels appear above controls, with each field on its own row.",
  horizontal: "Labels appear beside controls, with each field on its own row.",
  inline: "Fields flow alongside one another and wrap when space runs out.",
};

const modeDescriptions: Record<FormFieldEditMode | "readPretty", string> = {
  direct: "Edit values directly in the form.",
  click: "Click a value to edit it in a popover; confirm to save.",
  dblclick: "Double-click a value to edit it in a popover; confirm to save.",
  readPretty: "Show saved values as text. Compare alignment and wrapping with the labels.",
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
    name: "Alex",
    department: "Product design",
    notes: "Review progress every Wednesday and confirm the weekly plan.",
  });

  return (
    <CSpace direction="column" align="stretch" size={16}>
      <style>{inlineItemCss}</style>
      <CForm layout="vertical" editMode="direct">
        <CFormItem label="Form layout">
          <CRadioGroup
            aria-label="Form layout"
            options={layoutOptions}
            variant="enclosed"
            size="sm"
            value={layout}
            onValueChange={next => {
              if (next === "vertical" || next === "horizontal" || next === "inline") setLayout(next);
            }}
          />
        </CFormItem>
        <CFormItem label="Notes layout">
          <CRadioGroup
            aria-label="Notes layout"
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
        <CFormItem label="Edit mode">
          <CRadioGroup
            aria-label="Edit mode"
            options={modeOptions}
            variant="enclosed"
            size="sm"
            value={mode}
            onValueChange={next => {
              if (next === "direct" || next === "click" || next === "dblclick") setMode(next);
            }}
          />
        </CFormItem>
        <CFormItem label="Content alignment">
          <CRadioGroup
            aria-label="Content alignment"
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
        <CFormItem label="Read only display (readPretty)">
          <CCheckbox checked={readPretty} onValueChange={next => setReadPretty(next === true)}>
            readPretty
          </CCheckbox>
        </CFormItem>
      </CForm>
      <p style={{ margin: 0, overflowWrap: "anywhere" }}>
        Switch between direct, click and dblclick editing and toggle readPretty independently. Switch contentAlign to compare value alignment; Notes can also override the form layout.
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
        <CFormItem field="name" label="Name" required>
          <CInput
            value={model.name}
            placeholder="Enter a value"
            onValueChange={name => setModel(previous => ({ ...previous, name: name ?? "" }))}
          />
        </CFormItem>
        <CFormItem field="department" label="Team">
          <CInput
            value={model.department}
            placeholder="Enter a value"
            onValueChange={department => setModel(previous => ({ ...previous, department: department ?? "" }))}
          />
        </CFormItem>
        <CFormItem
          field="notes"
          label="Notes"
          layout={itemLayout === "inherit" ? undefined : itemLayout}
          help="Help stays below the control as the layout changes."
        >
          <CInput
            value={model.notes}
            placeholder="Enter a value"
            onValueChange={notes => setModel(previous => ({ ...previous, notes: notes ?? "" }))}
          />
        </CFormItem>
      </CForm>
      <p role="status" style={{ margin: 0, overflowWrap: "anywhere" }}>
        Current values: {JSON.stringify(model)}
      </p>
    </CSpace>
  );
}
