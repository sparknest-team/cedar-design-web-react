import { useState } from "react";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function InputTagAppearanceStates() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Input sizes</h4>
        <CSpace direction="column" size="lg">
          <CRadioGroup
            aria-label="Input sizes"
            variant="enclosed"
            size="sm"
            options={[...sizes]}
            value={size}
            onValueChange={(next) => setSize(next as (typeof sizes)[number])}
          />
          <CInputTag
            aria-label="Resizable tag input"
            defaultValue={["One"]}
            placeholder="Please enter a tag"
            size={size}
            clearable
          />
        </CSpace>
      </section>

      <section style={{ minWidth: 0, maxWidth: "100%" }}>
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Input states</h4>
        <CSpace direction="column" size="lg">
          <CInputTag aria-label="Disabled state" defaultValue={["Example"]} placeholder="Please enter" disabled />
          <CInputTag aria-label="Read-only state" defaultValue={["Example"]} placeholder="Please enter" readOnly />
          <CInputTag aria-label="Error state" defaultValue={["Example"]} placeholder="Please enter" status="danger" />
        </CSpace>
      </section>
    </div>
  );
}
