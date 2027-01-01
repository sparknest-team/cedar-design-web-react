import { useState } from "react";
import type { TabsProps } from "@cedar-design/ui-react/tabs";

export default function Position() {
  const [indicatorPosition, setIndicatorPosition] = useState<NonNullable<TabsProps["indicatorPosition"]>>("normal");
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");
  const [componentOrder, setComponentOrder] = useState<"nav-first" | "items-first">("nav-first");

  const navs = (
    <CTabsNavs key="navs">
      <CTabNav name="1" title="Tab 1" />
      <CTabNav name="2" title="Tab 2" />
      <CTabNav name="3" title="Tab 3" />
    </CTabsNavs>
  );

  const items = (
    <CTabsItems key="items">
      <CTabItem name="1">Content of Tab Panel 1</CTabItem>
      <CTabItem name="2">Content of Tab Panel 2</CTabItem>
      <CTabItem name="3">Content of Tab Panel 3</CTabItem>
    </CTabsItems>
  );

  return (
    <CSpace direction="column" size="lg">
      <CRadioGroup
        value={indicatorPosition}
        aria-label="Indicator position"
        onChange={(value) => setIndicatorPosition(value as NonNullable<TabsProps["indicatorPosition"]>)}
      >
        <CRadio value="normal">Normal (bottom/right)</CRadio>
        <CRadio value="reverse">Reverse (top/left)</CRadio>
      </CRadioGroup>
      <CRadioGroup
        value={orientation}
        aria-label="Orientation"
        onChange={(value) => setOrientation(value as "horizontal" | "vertical")}
      >
        <CRadio value="horizontal">Horizontal</CRadio>
        <CRadio value="vertical">Vertical</CRadio>
      </CRadioGroup>
      <CRadioGroup
        value={componentOrder}
        aria-label="Component order"
        onChange={(value) => setComponentOrder(value as "nav-first" | "items-first")}
      >
        <CRadio value="nav-first">TabsNavs → TabsItems</CRadio>
        <CRadio value="items-first">TabsItems → TabsNavs</CRadio>
      </CRadioGroup>
      <CTabs indicatorPosition={indicatorPosition} orientation={orientation}>
        {componentOrder === "items-first" ? [items, navs] : [navs, items]}
      </CTabs>
    </CSpace>
  );
}
