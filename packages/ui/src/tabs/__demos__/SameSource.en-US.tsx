import { useState } from "react";
import type { TabsName } from "@cedar-design/ui-react/tabs";

const items = [
  { key: "overview", title: "Overview" },
  { key: "details", title: "Details" },
  { key: "disabled", title: "Unavailable", disabled: true },
];

export default function SameSource() {
  const [active, setActive] = useState<TabsName>("overview");

  return (
    <CTabs value={active} onValueChange={setActive} swipeable lazyLoad>
      <CTabsNavs aria-label="Content category">
        {items.map((item) => (
          <CTabNav key={item.key} name={item.key} title={item.title} disabled={item.disabled} />
        ))}
      </CTabsNavs>
      <CTabsItems>
        {items.map((item) => (
          <CTabItem key={item.key} name={item.key}>
            {item.title} Content
          </CTabItem>
        ))}
      </CTabsItems>
    </CTabs>
  );
}
