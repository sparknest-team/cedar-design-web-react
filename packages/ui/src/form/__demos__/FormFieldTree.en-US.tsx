import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { CascaderOption, CascaderModel } from "@cedar-design/ui-react/cascader";
import type { TreeSelectValue } from "@cedar-design/ui-react/tree-select";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "Direct editing" },
  { value: "click", label: "Click to edit" },
  { value: "dblclick", label: "Double-click to edit" },
];

const regions = [
  {
    value: "east",
    label: "East China",
    children: [
      { value: "shanghai", label: "Shanghai" },
      {
        value: "zhejiang",
        label: "Zhejiang",
        children: [
          { value: "hangzhou", label: "Hangzhou" },
          { value: "ningbo", label: "Ningbo" },
        ],
      },
    ],
  },
  {
    value: "north",
    label: "North China",
    children: [
      { value: "beijing", label: "Beijing" },
      { value: "tianjin", label: "Tianjin (unavailable)", disabled: true },
    ],
  },
  { value: "south", label: "South China (unavailable)", disabled: true },
] satisfies CascaderOption[];

type Model = {
  region: CascaderModel | null | undefined;
  regions: CascaderModel | null | undefined;
  tree: TreeSelectValue;
  trees: TreeSelectValue;
};

export default function FormFieldTree() {
  const [editMode, setEditMode] = useState<EditMode>("direct");
  const [model, setModel] = useState<Model>({ region: "shanghai", regions: ["shanghai", "hangzhou"],
    tree: "shanghai", trees: ["shanghai", "hangzhou"] });

  return (
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Hierarchical fields">
        <CForm.Item layout="vertical" label="Field presentation">
          <CRadioGroup aria-label="Field presentation" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="region" label="Select one region">
            <CCascader options={regions} filterable value={model.region}
              onValueChange={region => setModel(previous => ({ ...previous, region }))}/>
          </CForm.Item>
          <CForm.Item field="regions" label="Select multiple regions">
            <CCascader options={regions} multiple filterable value={model.regions}
              onValueChange={regions => setModel(previous => ({ ...previous, regions }))}/>
          </CForm.Item>
          <CForm.Item field="tree" label="Select one tree node">
            <CTreeSelect data={regions} filterable value={model.tree}
              filterTreeNode={(query, node) => String(node.label).toLowerCase().includes(query.toLowerCase())}
              onValueChange={tree => setModel(previous => ({ ...previous, tree: tree ?? null }))}/>
          </CForm.Item>
          <CForm.Item field="trees" label="Select multiple tree nodes">
            <CTreeSelect data={regions} multiple treeCheckable filterable value={model.trees}
              filterTreeNode={(query, node) => String(node.label).toLowerCase().includes(query.toLowerCase())}
              onValueChange={trees => setModel(previous => ({ ...previous, trees: trees ?? [] }))}/>
          </CForm.Item>
        </CForm>
        <pre aria-label="Current model">{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
