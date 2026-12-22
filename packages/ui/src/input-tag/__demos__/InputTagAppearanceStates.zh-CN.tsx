import { useState } from "react";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function InputTagAppearanceStates() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>输入框尺寸</h4>
        <CSpace direction="column" size="lg">
          <CRadioGroup
            aria-label="输入框尺寸"
            variant="enclosed"
            size="sm"
            options={[...sizes]}
            value={size}
            onValueChange={(next) => setSize(next as (typeof sizes)[number])}
          />
          <CInputTag
            aria-label="可切换尺寸的标签输入"
            defaultValue={["标签一"]}
            placeholder="请输入标签"
            size={size}
            clearable
          />
        </CSpace>
      </section>

      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>输入框状态</h4>
        <CSpace direction="column" size="lg">
          <CInputTag aria-label="禁用状态" defaultValue={["示例"]} placeholder="请输入" disabled />
          <CInputTag aria-label="只读状态" defaultValue={["示例"]} placeholder="请输入" readOnly />
          <CInputTag aria-label="错误状态" defaultValue={["示例"]} placeholder="请输入" status="danger" />
        </CSpace>
      </section>
    </div>
  );
}
