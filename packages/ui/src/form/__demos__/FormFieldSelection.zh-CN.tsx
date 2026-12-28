import { useState } from "react";
import type { AutoCompleteEntry } from "@cedar-design/ui-react/auto-complete";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { PeopleSelectValue } from "@cedar-design/ui-react/people-select";
import type { SelectOption } from "@cedar-design/ui-react/select";

const presentations = ["direct", "click", "dblclick"].map(value => ({ value, label: value }));

const devices: SelectOption[] = [
  {
    isGroup: true,
    label: "常用设备",
    options: [
      { value: "laptop", label: "笔记本" },
      { value: "phone", label: "手机" },
      { value: "tablet", label: "平板" },
    ],
  },
  {
    isGroup: true,
    label: "其他设备",
    options: [
      { value: "desktop", label: "台式工作站" },
      { value: "watch", label: "智能手表（暂不可选）", disabled: true },
    ],
  },
];

const people = [
  { value: "lin", label: "林晓 · 研发" },
  { value: "chen", label: "陈晨 · 设计" },
  { value: "zhou", label: "周宁 · 运营" },
];

const suggestions: AutoCompleteEntry[] = [
  {
    isGroup: true,
    label: "技术团队",
    options: [{ value: "研发" }, { value: "研发平台" }, { value: "研发基础设施" }],
  },
  {
    isGroup: true,
    label: "协作团队",
    options: [{ value: "设计" }, { value: "运营" }, { value: "归档团队", disabled: true }],
  },
];

const outputStyle = {
  boxSizing: "border-box",
  width: "100%",
  minWidth: 0,
  maxWidth: "100%",
  maxHeight: 240,
  margin: 0,
  padding: 12,
  overflow: "auto",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  borderRadius: 6,
  background: "var(--c-sys-color-surface-muted)",
  color: "var(--c-sys-color-content-secondary)",
  fontSize: 12,
  lineHeight: 1.6,
} as const;

export default function FormFieldSelection() {
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [model, setModel] = useState<{
    device: string;
    devices: string[];
    keyword: string | null;
    person: PeopleSelectValue;
  }>({
    device: "laptop",
    devices: ["laptop", "phone"],
    keyword: "研发",
    person: "lin",
  });

  return (
    <CSpace direction="column" align="stretch" size={16}>
      <CFormItem layout="vertical" size="sm" label="字段展示方式">
        <CRadioGroup
          aria-label="字段展示方式"
          options={presentations}
          variant="enclosed"
          size="sm"
          value={editMode}
          editMode="direct"
          onValueChange={mode => {
            if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
          }}
        />
      </CFormItem>
      <CForm model={model} editMode={editMode}>
        <CFormItem field="device" label="单选设备">
          <CSelect
            options={devices}
            filterable
            value={model.device}
            onValueChange={device => setModel(previous => ({ ...previous, device: typeof device === "string" ? device : "" }))}
          />
        </CFormItem>
        <CFormItem field="devices" label="多选设备">
          <CSelect
            options={devices}
            multiple
            filterable
            limit={3}
            value={model.devices}
            onValueChange={nextDevices =>
              setModel(previous => ({
                ...previous,
                devices: Array.isArray(nextDevices) ? nextDevices.filter((item): item is string => typeof item === "string") : [],
              }))
            }
          />
        </CFormItem>
        <CFormItem field="keyword" label="自动补全">
          <CAutoComplete
            options={suggestions}
            clearable
            placeholder="输入或选择团队"
            value={model.keyword}
            onValueChange={keyword => setModel(previous => ({ ...previous, keyword }))}
          />
        </CFormItem>
        <CFormItem field="person" label="人员">
          <CPeopleSelect
            options={people}
            label={people.find(item => item.value === model.person)?.label}
            clearable
            placeholder="搜索人员"
            value={model.person}
            onValueChange={person => setModel(previous => ({ ...previous, person }))}
          />
        </CFormItem>
      </CForm>
      <pre aria-label="当前模型" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </CSpace>
  );
}
