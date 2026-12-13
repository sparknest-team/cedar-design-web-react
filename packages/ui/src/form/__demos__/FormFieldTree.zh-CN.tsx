import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { CascaderOption, CascaderModel } from "@cedar-design/ui-react/cascader";
import type { TreeSelectValue } from "@cedar-design/ui-react/tree-select";

type EditMode = "direct" | "click" | "dblclick";
const presentations = [
  { value: "direct", label: "直接编辑" },
  { value: "click", label: "单击编辑" },
  { value: "dblclick", label: "双击编辑" },
];

const regions = [
  {
    value: "east",
    label: "华东",
    children: [
      { value: "shanghai", label: "上海" },
      {
        value: "zhejiang",
        label: "浙江",
        children: [
          { value: "hangzhou", label: "杭州" },
          { value: "ningbo", label: "宁波" },
        ],
      },
    ],
  },
  {
    value: "north",
    label: "华北",
    children: [
      { value: "beijing", label: "北京" },
      { value: "tianjin", label: "天津（不可用）", disabled: true },
    ],
  },
  { value: "south", label: "华南（不可用）", disabled: true },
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
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="级联与树形字段">
        <CForm.Item layout="vertical" label="字段展示方式">
          <CRadioGroup aria-label="字段展示方式" options={presentations}
            variant="enclosed" size="sm" value={editMode} editMode="direct"
            onValueChange={mode => {
              if (mode === "direct" || mode === "click" || mode === "dblclick") setEditMode(mode);
            }}/>
        </CForm.Item>
        <CForm model={model} editMode={editMode}>
          <CForm.Item field="region" label="地区单选">
            <CCascader options={regions} filterable value={model.region}
              onValueChange={region => setModel(previous => ({ ...previous, region }))}/>
          </CForm.Item>
          <CForm.Item field="regions" label="地区多选">
            <CCascader options={regions} multiple filterable value={model.regions}
              onValueChange={regions => setModel(previous => ({ ...previous, regions }))}/>
          </CForm.Item>
          <CForm.Item field="tree" label="树节点单选">
            <CTreeSelect data={regions} filterable value={model.tree}
              filterTreeNode={(query, node) => String(node.label).toLowerCase().includes(query.toLowerCase())}
              onValueChange={tree => setModel(previous => ({ ...previous, tree: tree ?? null }))}/>
          </CForm.Item>
          <CForm.Item field="trees" label="树节点多选">
            <CTreeSelect data={regions} multiple treeCheckable filterable value={model.trees}
              filterTreeNode={(query, node) => String(node.label).toLowerCase().includes(query.toLowerCase())}
              onValueChange={trees => setModel(previous => ({ ...previous, trees: trees ?? [] }))}/>
          </CForm.Item>
        </CForm>
        <pre aria-label="当前模型">{JSON.stringify(model, null, 2)}</pre>
      </section>
    </CConfigProvider>
  );
}
