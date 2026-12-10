import { useState } from "react";
import type { TabsName } from "@cedar-design/ui-react/tabs";

export default function Navigation() {
  const [value, setValue] = useState<TabsName>("overview");
  return (
    <section>
      <CTabs value={value} onChange={setValue} activationMode="manual">
        <CTabs.TabsNavs aria-label="配送进度">
          <CTabs.TabNav name="overview" title="概览" />
          <CTabs.TabNav name="archived" title="已归档" disabled />
          <CTabs.TabNav name="tracking" title="物流" />
        </CTabs.TabsNavs>
      </CTabs>
      <p role="status">{value === "overview" ? "已选中概览" : "已选中物流"}</p>
    </section>
  );
}
