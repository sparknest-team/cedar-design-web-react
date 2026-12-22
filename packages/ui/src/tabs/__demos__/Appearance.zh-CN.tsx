import { useState } from "react";
import type { TabsVariant } from "@cedar-design/ui-react/tabs";

export default function Appearance() {
  const [variant, setVariant] = useState<TabsVariant>("line");
  const [large, setLarge] = useState(false);
  const [stretch, setStretch] = useState(false);
  return (
    <section>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="外观"
          value={variant}
          options={[
            { label: "线条", value: "line" },
            { label: "卡片", value: "card" },
            { label: "描边", value: "outline" },
            { label: "简洁", value: "plain" },
            { label: "胶囊", value: "capsule" },
            { label: "围合", value: "enclosed" },
          ]}
          onValueChange={next => {
            if (next === "line" || next === "card" || next === "outline" || next === "plain" || next === "capsule" || next === "enclosed") {
              setVariant(next);
            }
          }}
        />
        <CCheckbox checked={large} onValueChange={checked => setLarge(checked === true)}>大尺寸</CCheckbox>
        <CCheckbox checked={stretch} onValueChange={checked => setStretch(checked === true)}>填满容器高度</CCheckbox>
      </div>
      <CTabs tabListAriaLabel="配送进度" variant={variant} size={large ? "lg" : "sm"} justify={stretch} style={{ minHeight: 130 }}>
        <CTabs.TabPane name="overview" title="概览">订单已确认。</CTabs.TabPane>
        <CTabs.TabPane name="tracking" title="物流">包裹已从仓库发出。</CTabs.TabPane>
        <CTabs.TabPane name="archived" title="已归档" disabled>该记录已归档。</CTabs.TabPane>
      </CTabs>
    </section>
  );
}
