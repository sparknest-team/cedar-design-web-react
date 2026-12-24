import { useState } from "react";
import type { TabsName } from "@cedar-design/ui-react/tabs";

const items = [
  { key: "overview", title: "概览" },
  { key: "details", title: "详情" },
  { key: "disabled", title: "不可用", disabled: true },
];

export default function SameSource() {
  const [active, setActive] = useState<TabsName>("overview");

  return (
    <CTabs value={active} onValueChange={setActive} swipeable lazyLoad>
      <CTabsNavs aria-label="内容分类">
        {items.map((item) => (
          <CTabNav key={item.key} name={item.key} title={item.title} disabled={item.disabled} />
        ))}
      </CTabsNavs>
      <CTabsItems>
        {items.map((item) => (
          <CTabItem key={item.key} name={item.key}>
            {item.title}内容
          </CTabItem>
        ))}
      </CTabsItems>
    </CTabs>
  );
}
