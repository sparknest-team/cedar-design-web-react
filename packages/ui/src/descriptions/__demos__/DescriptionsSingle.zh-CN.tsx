import { useState } from "react";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function ShippingContact() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  return (
    <CSpace direction="column" block align="stretch" size={16}>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="尺寸"
        value={size}
        options={[...sizes]}
        onValueChange={next => {
          const selected = sizes.find(item => item === next);
          if (selected) setSize(selected);
        }}
      />
      <CDescriptions size={size} title={<strong>配送联系人</strong>} column={1}>
        <CDescriptionsItem label="收件人">林宁</CDescriptionsItem>
        <CDescriptionsItem label="交接时间">09:30–11:00</CDescriptionsItem>
        <CDescriptionsItem label="交接地点">西门服务台</CDescriptionsItem>
      </CDescriptions>
    </CSpace>
  );
}
