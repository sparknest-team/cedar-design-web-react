import { useState } from "react";
import type { TabsName } from "@cedar-design/ui-react/tabs";

export default function Navigation() {
  const [value, setValue] = useState<TabsName>("overview");
  return (
    <section>
      <CTabs value={value} onChange={setValue} activationMode="manual">
        <CTabs.TabsNavs aria-label="Delivery progress">
          <CTabs.TabNav name="overview" title="Overview" />
          <CTabs.TabNav name="archived" title="Archived" disabled />
          <CTabs.TabNav name="tracking" title="Tracking" />
        </CTabs.TabsNavs>
      </CTabs>
      <p role="status">{value === "overview" ? "Overview selected" : "Tracking selected"}</p>
    </section>
  );
}
