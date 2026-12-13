import { useState } from "react";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ShippingContact() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  return (
    <CSpace direction="column" block align="stretch" size={16}>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Size"
        value={size}
        options={[...sizes]}
        onValueChange={next => {
          const selected = sizes.find(item => item === next);
          if (selected) setSize(selected);
        }}
      />
      <CDescriptions size={size} title={<strong>Shipping contact</strong>} column={1}>
        <CDescriptionsItem label="Recipient">Riley</CDescriptionsItem>
        <CDescriptionsItem label="Handover time">09:30–11:00</CDescriptionsItem>
        <CDescriptionsItem label="Handover location">West entrance reception</CDescriptionsItem>
      </CDescriptions>
    </CSpace>
  );
}
