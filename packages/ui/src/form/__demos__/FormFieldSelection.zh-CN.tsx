import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { SelectOption } from "@cedar-design/ui-react/select";
import type { AutoCompleteEntry } from "@cedar-design/ui-react/auto-complete";
import type { PeopleSelectValue } from "@cedar-design/ui-react/people-select";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "click", label: "单击编辑" },
  { value: "dblclick", label: "双击编辑" },
];

const devices: SelectOption[] = [
  { isGroup: true, label: "常用设备", options: [
    { value: "laptop", label: "笔记本电脑" },
    { value: "phone", label: "手机" },
    { value: "tablet", label: "平板电脑" },
  ] },
  { isGroup: true, label: "其他设备", options: [
    { value: "desktop", label: "台式工作站" },
    { value: "watch", label: "智能手表（不可用）", disabled: true },
  ] },
];

const suggestions: AutoCompleteEntry[] = [
  { isGroup: true, label: "研发团队", options: [
    { value: "研发" },
    { value: "研发平台" },
    { value: "研发基础设施" },
  ] },
  { isGroup: true, label: "协作团队", options: [
    { value: "设计" },
    { value: "运营" },
    { value: "归档团队", disabled: true },
  ] },
];

const people = [
  { value: "lin", label: "林晓 · 研发" },
  { value: "chen", label: "陈晨 · 设计" },
  { value: "zhou", label: "周宁 · 运营" },
];

type Model = {
  device: string;
  devices: string[];
  keyword: string | null;
  person: PeopleSelectValue;
};

export default function FormFieldSelection() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({ device: "laptop", devices: ["laptop", "phone"], keyword: "研发", person: "lin" });

  return (
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="选择和自动补全">
        <CForm.Item layout="vertical" label="字段展示方式">
          <CRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="device" label="设备单选">
            <CSelect options={devices} filterable value={model.device}
              onValueChange={device => setModel(previous => ({ ...previous, device: typeof device === "string" ? device : "" }))}/>
          </CForm.Item>
          <CForm.Item field="devices" label="设备多选">
            <CSelect options={devices} multiple filterable limit={3} value={model.devices}
              onValueChange={devices => setModel(previous => ({ ...previous, devices: Array.isArray(devices) ? devices.filter(item => typeof item === "string") : [] }))}/>
          </CForm.Item>
          <CForm.Item field="keyword" label="自动补全">
            <CAutoComplete options={suggestions} clearable placeholder="输入或选择一个团队"
              value={model.keyword} onValueChange={keyword => setModel(previous => ({ ...previous, keyword }))}/>
          </CForm.Item>
          <CForm.Item field="person" label="人员">
            <CPeopleSelect options={people} clearable placeholder="搜索人员"
              value={model.person} onValueChange={person => setModel(previous => ({ ...previous, person }))}/>
          </CForm.Item>
        </CForm>
        <pre aria-label="当前模型">{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
