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
          aria-label="Variant"
          value={variant}
          options={[
            { label: "Line", value: "line" },
            { label: "Card", value: "card" },
            { label: "Outline", value: "outline" },
            { label: "Plain", value: "plain" },
            { label: "Capsule", value: "capsule" },
            { label: "Enclosed", value: "enclosed" },
          ]}
          onValueChange={next => {
            if (next === "line" || next === "card" || next === "outline" || next === "plain" || next === "capsule" || next === "enclosed") {
              setVariant(next);
            }
          }}
        />
        <CCheckbox checked={large} onValueChange={checked => setLarge(checked === true)}>Large size</CCheckbox>
        <CCheckbox checked={stretch} onValueChange={checked => setStretch(checked === true)}>Fill container height</CCheckbox>
      </div>
      <CTabs tabListAriaLabel="Delivery progress" variant={variant} size={large ? "lg" : "sm"} justify={stretch} style={{ minHeight: 130 }}>
        <CTabs.TabPane name="overview" title="Overview">The order is confirmed.</CTabs.TabPane>
        <CTabs.TabPane name="tracking" title="Tracking">The parcel has left the warehouse.</CTabs.TabPane>
        <CTabs.TabPane name="archived" title="Archived" disabled>This record has been archived.</CTabs.TabPane>
      </CTabs>
    </section>
  );
}
