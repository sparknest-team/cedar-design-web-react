import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

type TreeSize = "xs" | "sm" | "md" | "lg" | "xl";

const basicTreeData: TreeNodeData[] = [
  {
    label: "主干 0-0",
    value: "0-0",
    children: [
      {
        label: "分支 0-0-0",
        value: "0-0-0",
        children: [
          { label: "叶节点", value: "0-0-0-0" },
          { label: "叶节点", value: "0-0-0-1" },
        ],
      },
      {
        label: "分支 0-0-1",
        value: "0-0-1",
        children: [{ label: "叶节点", value: "0-0-1-0" }],
      },
    ],
  },
];

const lineTreeData: TreeNodeData[] = [
  {
    label: "主干 1",
    value: "0-0",
    children: [
      {
        label: "分支 1-0",
        value: "0-0-0",
        children: [
          { label: "叶节点", value: "0-0-0-0" },
          {
            label: "叶节点",
            value: "0-0-0-1",
            children: [{ label: "叶节点", value: "0-0-0-1-0" }],
          },
          { label: "叶节点", value: "0-0-0-2" },
        ],
      },
      { label: "分支 1-1", value: "0-0-1" },
      {
        label: "分支 1-2",
        value: "0-0-2",
        children: [
          { label: "叶节点", value: "0-0-2-0" },
          { label: "叶节点", value: "0-0-2-1" },
        ],
      },
    ],
  },
  { label: "主干 2", value: "0-1" },
  {
    label: "主干 3",
    value: "0-2",
    children: [
      {
        label: "分支 3-0",
        value: "0-2-0",
        children: [
          { label: "叶节点", value: "0-2-0-0" },
          { label: "叶节点", value: "0-2-0-1" },
        ],
      },
    ],
  },
];

const sizes: TreeSize[] = ["xs", "sm", "md", "lg", "xl"];

export default function Density() {
  const [size, setSize] = useState<TreeSize>("md");
  const [showLine, setShowLine] = useState(true);

  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="size">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>不同尺寸</h4>
        <div style={{ marginBottom: 20 }}>
          <CRadioGroup
            aria-label="树节点尺寸"
            variant="enclosed"
            value={size}
            onValueChange={(next) => {
              if (
                next === "xs" ||
                next === "sm" ||
                next === "md" ||
                next === "lg" ||
                next === "xl"
              ) {
                setSize(next);
              }
            }}
          >
            {sizes.map((item) => (
              <CRadio key={item} value={item}>
                {item}
              </CRadio>
            ))}
          </CRadioGroup>
        </div>
        <CTree
          aria-label="不同尺寸树"
          blockNode
          checkable
          size={size}
          data={basicTreeData}
        />
      </section>

      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="block-node">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>节点占一行</h4>
        <CTree aria-label="整行节点树" blockNode data={basicTreeData} />
      </section>

      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="show-line">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>显示连接线</h4>
        <div style={{ marginBottom: 12, display: "flex", alignItems: "center", gap: 12 }}>
          <CTypographyText>showLine</CTypographyText>
          <CSwitch
            aria-label="显示连接线"
            value={showLine}
            onValueChange={(next) => setShowLine(Boolean(next))}
          />
        </div>
        <CTree
          aria-label="连接线树"
          defaultSelectedValues={["0-0-1"]}
          data={lineTreeData}
          showLine={showLine}
        />
      </section>
    </div>
  );
}
