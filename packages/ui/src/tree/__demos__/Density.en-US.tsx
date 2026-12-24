import { useState } from "react";
import type { TreeNodeData } from "@cedar-design/ui-react/tree";

type TreeSize = "xs" | "sm" | "md" | "lg" | "xl";

const basicTreeData: TreeNodeData[] = [
  {
    label: "Trunk 0-0",
    value: "0-0",
    children: [
      {
        label: "Branch 0-0-0",
        value: "0-0-0",
        children: [
          { label: "Leaf", value: "0-0-0-0" },
          { label: "Leaf", value: "0-0-0-1" },
        ],
      },
      {
        label: "Branch 0-0-1",
        value: "0-0-1",
        children: [{ label: "Leaf", value: "0-0-1-0" }],
      },
    ],
  },
];

const lineTreeData: TreeNodeData[] = [
  {
    label: "Trunk 1",
    value: "0-0",
    children: [
      {
        label: "Trunk 1-0",
        value: "0-0-0",
        children: [
          { label: "leaf", value: "0-0-0-0" },
          {
            label: "leaf",
            value: "0-0-0-1",
            children: [{ label: "leaf", value: "0-0-0-1-0" }],
          },
          { label: "leaf", value: "0-0-0-2" },
        ],
      },
      { label: "Trunk 1-1", value: "0-0-1" },
      {
        label: "Trunk 1-2",
        value: "0-0-2",
        children: [
          { label: "leaf", value: "0-0-2-0" },
          { label: "leaf", value: "0-0-2-1" },
        ],
      },
    ],
  },
  { label: "Trunk 2", value: "0-1" },
  {
    label: "Trunk 3",
    value: "0-2",
    children: [
      {
        label: "Trunk 3-0",
        value: "0-2-0",
        children: [
          { label: "leaf", value: "0-2-0-0" },
          { label: "leaf", value: "0-2-0-1" },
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
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>size</h4>
        <div style={{ marginBottom: 20 }}>
          <CRadioGroup
            aria-label="Tree size"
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
          aria-label="Sized tree"
          blockNode
          checkable
          size={size}
          data={basicTreeData}
        />
      </section>

      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="block-node">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>block node</h4>
        <CTree aria-label="Full-row block tree" blockNode data={basicTreeData} />
      </section>

      <section style={{ minWidth: 0, maxWidth: "100%" }} data-comparison-scene="show-line">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>show line</h4>
        <div style={{ marginBottom: 12, display: "flex", alignItems: "center", gap: 12 }}>
          <CTypographyText>showLine</CTypographyText>
          <CSwitch
            aria-label="Show connecting lines"
            value={showLine}
            onValueChange={(next) => setShowLine(Boolean(next))}
          />
        </div>
        <CTree
          aria-label="Tree with connecting lines"
          defaultSelectedValues={["0-0-1"]}
          data={lineTreeData}
          showLine={showLine}
        />
      </section>
    </div>
  );
}
