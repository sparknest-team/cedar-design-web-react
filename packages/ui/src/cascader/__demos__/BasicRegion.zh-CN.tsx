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
      <CCascader value={value} onValueChange={setValue} options={options} placeholder="请选择地区" />
      <p role="status">当前值：{value == null ? "未选择" : String(value)}</p>
    </CSpace>
  );
}
