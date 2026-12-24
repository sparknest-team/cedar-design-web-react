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

export default function DescriptionsSingle() {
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
      <CDescriptions column={1} data={data} size={size} style={{ marginTop: 20 }} title="用户信息" />
    </div>
  );
}
