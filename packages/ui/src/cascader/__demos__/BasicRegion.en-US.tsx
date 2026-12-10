import { useState } from "react";
import type { CascaderModel } from "@cedar-design/ui-react/cascader";

const options = [
  {
    value: "beijing",
    label: "Beijing",
    children: [
      {
        value: "chaoyang",
        label: "ChaoYang",
        children: [
          {
            value: "datunli",
            label: "Datunli",
          },
        ],
      },
      {
        value: "haidian",
        label: "Haidian",
      },
      {
        value: "dongcheng",
        label: "Dongcheng",
      },
      {
        value: "xicheng",
        label: "Xicheng",
        children: [
          {
            value: "jinrongjie",
            label: "Jinrongjie",
          },
          {
            value: "tianqiao",
            label: "Tianqiao",
          },
        ],
      },
    ],
  },
  {
    value: "shanghai",
    label: "Shanghai",
    children: [
      {
        value: "huangpu",
        label: "Huangpu",
      },
    ],
  },
];

export default function BasicRegion() {
  const [value, setValue] = useState<CascaderModel | null>();
  return (
    <CSpace direction="column" size="lg">
      <CCascader value={value} onValueChange={setValue} options={options} placeholder="Select a region" />
      <p role="status">Current value: {value == null ? "Not selected" : String(value)}</p>
    </CSpace>
  );
}
