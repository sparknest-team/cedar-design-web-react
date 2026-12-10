import type { TabsVariant } from "@cedar-design/ui-react/tabs";

export default function Variants() {
  const variants: [TabsVariant, string][] = [
    ["line", "Line"], ["card", "Card"], ["outline", "Outline"],
    ["plain", "Plain"], ["capsule", "Capsule"], ["enclosed", "Enclosed"],
  ];
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {variants.map(([variant, label]) => (
        <CTabs key={variant} tabListAriaLabel={label} variant={variant}>
          <CTabs.TabPane name="overview" title="Overview">The order is confirmed.</CTabs.TabPane>
          <CTabs.TabPane name="tracking" title="Tracking">The parcel has left the warehouse.</CTabs.TabPane>
        </CTabs>
      ))}
    </div>
  );
}
