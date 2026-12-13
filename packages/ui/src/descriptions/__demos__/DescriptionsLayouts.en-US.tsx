import { useState } from "react";

const layouts = [
  { value: "horizontal", label: "Horizontal" },
  { value: "vertical", label: "Vertical" },
  { value: "inline-horizontal", label: "Inline horizontal" },
  { value: "inline-vertical", label: "Inline vertical" },
  { value: "inline-auto", label: "Inline auto" },
] as const;

type LayoutValue = (typeof layouts)[number]["value"];

const details = [
  { label: "Order", value: "A-542" },
  { label: "Counter", value: "3" },
  { label: "Note", value: "Bring the pickup code", span: 2 },
];

export default function DeliveryLayouts() {
  const [layout, setLayout] = useState<LayoutValue>("horizontal");
  return (
    <CSpace direction="column" block align="stretch" size={16}>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Layout mode"
        value={layout}
        options={[...layouts]}
        onValueChange={next => {
          const found = layouts.find(item => item.value === next);
          if (found) setLayout(found.value);
        }}
      />
      <CDescriptions title="Order details" layout={layout} column={2} data={details}
        renderValue={({ index, value }) => <span data-field-index={index}>{typeof value === "function" ? value() : value}</span>} />
    </CSpace>
  );
}
