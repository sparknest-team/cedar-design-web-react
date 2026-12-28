import { useState } from "react";
import type { CascaderModel, CascaderOption } from "@cedar-design/ui-react/cascader";
import type { FormFieldEditMode } from "@cedar-design/ui-react/form";
import type { TreeSelectValue } from "@cedar-design/ui-react/tree-select";

const presentations = ["direct", "click", "dblclick"].map(value => ({ value, label: value }));

const regions = [
  {
    label: "East China",
    value: "east",
    children: [
      { label: "Shanghai", value: "shanghai" },
      {
        label: "Zhejiang",
        value: "zhejiang",
        children: [
          { label: "Hangzhou", value: "hangzhou" },
          { label: "Ningbo", value: "ningbo" },
        ],
      },
    ],
  },
  {
    label: "North China",
    value: "north",
    children: [
      { label: "Beijing", value: "beijing" },
      { label: "Tianjin", value: "tianjin" },
    ],
  },
  { label: "South China (unavailable)", value: "south", disabled: true },
] satisfies CascaderOption[];

const treeOptions = [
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
      { value: "tianjin", label: "Tianjin", disabled: true },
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
      <CFormItem layout="vertical" size="sm" label="Field presentation">
        <CRadioGroup
          aria-label="Field presentation"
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
        <CFormItem field="region" label="Region">
          <CCascader
            options={regions}
            filterable
            value={model.region}
            onValueChange={region => setModel(previous => ({ ...previous, region }))}
          />
        </CFormItem>
        <CFormItem field="regions" label="Select multiple regions">
          <CCascader
            options={regions}
            multiple
            filterable
            formatLabel={path => path.map(item => String(item.label ?? "")).join(" / ")}
            value={model.regions}
            onValueChange={nextRegions => setModel(previous => ({ ...previous, regions: nextRegions }))}
          />
        </CFormItem>
        <CFormItem field="tree" label="Tree select">
          <CTreeSelect
            data={treeOptions}
            filterable
            filterTreeNode={(query, node) => String(node.label).toLowerCase().includes(query.toLowerCase())}
            value={model.tree}
            onValueChange={tree => setModel(previous => ({ ...previous, tree: tree ?? null }))}
          />
        </CFormItem>
        <CFormItem field="trees" label="Select multiple tree nodes">
          <CTreeSelect
            data={treeOptions}
            multiple
            treeCheckable
            filterable
            filterTreeNode={(query, node) => String(node.label).toLowerCase().includes(query.toLowerCase())}
            value={model.trees}
            onValueChange={trees => setModel(previous => ({ ...previous, trees: trees ?? [] }))}
          />
        </CFormItem>
      </CForm>
      <pre aria-label="Current model" style={outputStyle}>{JSON.stringify(model, null, 2)}</pre>
    </CSpace>
  );
}
