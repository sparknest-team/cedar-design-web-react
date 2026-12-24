import { useState } from "react";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
type SizeValue = (typeof sizes)[number];

const data = [
  { label: "姓名", value: "苏格拉底" },
  { label: "手机号", value: "123-1234-1234" },
  { label: "现居地", value: "北京" },
  { label: "籍贯", value: "北京" },
  { label: "地址", value: "北京市海淀区知春路盈都大厦" },
];

const inlineAutoData = [
  { label: "姓名：", value: "苏格拉底" },
  { label: "手机号：", value: "123-1234-1234" },
  { label: "现居地：", value: "北京" },
];

export default function DescriptionsLayouts() {
  const [size, setSize] = useState<SizeValue>("md");

  return (
    <div>
      <CRadioGroup
        value={size}
        variant="enclosed"
        aria-label="尺寸"
        onValueChange={next => {
          const found = sizes.find(item => item === next);
          if (found) setSize(found);
        }}
      >
        {sizes.map(value => (
          <CRadio key={value} value={value}>
            {value}
          </CRadio>
        ))}
      </CRadioGroup>
      <div style={{ marginTop: 20 }}>
        <CDescriptions data={data} size={size} title="用户信息（horizontal）" bordered />
        <CDescriptions data={data} size={size} title="用户信息（inline-horizontal）" layout="inline-horizontal" bordered />
        <CDescriptions data={data} size={size} title="用户信息（vertical）" layout="vertical" bordered />
        <CDescriptions data={data} size={size} title="用户信息（inline-vertical）" layout="inline-vertical" bordered />
        <CDescriptions data={inlineAutoData} size={size} title="用户信息（inline-auto）" layout="inline-auto" />
      </div>
    </div>
  );
}
