import { useState } from "react";

const layouts = [
  { value: "horizontal", label: "水平" },
  { value: "vertical", label: "垂直" },
  { value: "inline-horizontal", label: "行内水平" },
  { value: "inline-vertical", label: "行内垂直" },
  { value: "inline-auto", label: "行内自适应" },
] as const;

type LayoutValue = (typeof layouts)[number]["value"];

const details = [
  { label: "订单", value: "A-542" },
  { label: "柜台", value: "3" },
  { label: "备注", value: "携带取件码", span: 2 },
];

export default function DeliveryLayouts() {
  const [layout, setLayout] = useState<LayoutValue>("horizontal");
  return (
    <CSpace direction="column" block align="stretch" size={16}>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="布局模式"
        value={layout}
        options={[...layouts]}
        onValueChange={next => {
          const found = layouts.find(item => item.value === next);
          if (found) setLayout(found.value);
        }}
      />
      <CDescriptions title="订单明细" layout={layout} column={2} data={details}
        renderValue={({ index, value }) => <span data-field-index={index}>{typeof value === "function" ? value() : value}</span>} />
    </CSpace>
  );
}
