import type { TabsVariant } from "@cedar-design/ui-react/tabs";

export default function Variants() {
  const variants: [TabsVariant, string][] = [
    ["line", "线条"], ["card", "卡片"], ["outline", "描边"],
    ["plain", "简洁"], ["capsule", "胶囊"], ["enclosed", "围合"],
  ];
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {variants.map(([variant, label]) => (
        <CTabs key={variant} tabListAriaLabel={label} variant={variant}>
          <CTabs.TabPane name="overview" title="概览">订单已确认。</CTabs.TabPane>
          <CTabs.TabPane name="tracking" title="物流">包裹已从仓库发出。</CTabs.TabPane>
        </CTabs>
      ))}
    </div>
  );
}
