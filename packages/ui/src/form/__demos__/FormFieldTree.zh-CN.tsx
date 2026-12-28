import { useState } from "react";
import type { CascaderModel, CascaderOption } from "@cedar-design/ui-react/cascader";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { TreeSelectValue } from "@cedar-design/ui-react/tree-select";

const presentations = ["direct", "click", "dblclick"].map(value => ({ value, label: value }));

const regions = [
  {
    label: "华东",
    value: "east",
    children: [
      { label: "上海", value: "shanghai" },
      {
        label: "浙江",
        value: "zhejiang",
        children: [
          { label: "杭州", value: "hangzhou" },
          { label: "宁波", value: "ningbo" },
        ],
      },
    ],
  },
  {
    label: "华北",
    value: "north",
    children: [
      { label: "北京", value: "beijing" },
      { label: "天津", value: "tianjin" },
    ],
  },
  { label: "华南（暂不可选）", value: "south", disabled: true },
] satisfies CascaderOption[];

const treeOptions = [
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
      { value: "tianjin", label: "天津", disabled: true },
    ],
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

export default function FormFieldTree() {
  const [editMode, setEditMode] = useState<FormFieldEditMode>("direct");
  const [model, setModel] = useState<{
    regions: CascaderModel | null | undefined;
    region: CascaderModel | null | undefined;
    tree: TreeSelectValue;
    trees: TreeSelectValue;
  }>({
    regions: ["shanghai", "hangzhou"],
    region: "shanghai",
    tree: "shanghai",
    trees: ["shanghai", "hangzhou"],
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
        <CFormItem field="region" label="地区">
          <CCascader
            options={regions}
            filterable
            value={model.region}
            onValueChange={region => setModel(previous => ({ ...previous, region }))}
          />
        </CFormItem>
        <CFormItem field="regions" label="多选地区">
          <CCascader
            options={regions}
            multiple
            filterable
            formatLabel={path => path.map(item => String(item.label ?? "")).join(" / ")}
            value={model.regions}
            onValueChange={nextRegions => setModel(previous => ({ ...previous, regions: nextRegions }))}
          />
        </CFormItem>
        <CFormItem field="tree" label="树选择">
          <CTreeSelect
            data={treeOptions}
            filterable
            filterTreeNode={(query, node) => String(node.label).includes(query)}
            value={model.tree}
            onValueChange={tree => setModel(previous => ({ ...previous, tree: tree ?? null }))}
          />
        </CFormItem>
        <CFormItem field="trees" label="多选树节点">
          <CTreeSelect
            data={treeOptions}
            multiple
            treeCheckable
            filterable
            filterTreeNode={(query, node) => String(node.label).includes(query)}
            value={model.trees}
            onValueChange={trees => setModel(previous => ({ ...previous, trees: trees ?? [] }))}
          />
        </CFormItem>
      </CForm>
      <pre aria-label="当前模型" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </CSpace>
  );
}
