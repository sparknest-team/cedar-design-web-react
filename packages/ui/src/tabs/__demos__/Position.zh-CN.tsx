import { useState } from "react";
import type { TabsProps } from "@cedar-design/ui-react/tabs";

export default function Position() {
  const [indicatorPosition, setIndicatorPosition] = useState<NonNullable<TabsProps["indicatorPosition"]>>("normal");
  const [orientation, setOrientation] = useState<"horizontal" | "vertical">("horizontal");
  const [componentOrder, setComponentOrder] = useState<"nav-first" | "items-first">("nav-first");

  const navs = (
    <CTabsNavs key="navs">
      <CTabNav name="1" title="标签 1" />
      <CTabNav name="2" title="标签 2" />
      <CTabNav name="3" title="标签 3" />
    </CTabsNavs>
  );

  const items = (
    <CTabsItems key="items">
      <CTabItem name="1">标签面板 1 内容</CTabItem>
      <CTabItem name="2">标签面板 2 内容</CTabItem>
      <CTabItem name="3">标签面板 3 内容</CTabItem>
    </CTabsItems>
  );

  return (
    <CSpace direction="column" size="lg">
      <CRadioGroup
        value={indicatorPosition}
        aria-label="指示器位置"
        onChange={(value) => setIndicatorPosition(value as NonNullable<TabsProps["indicatorPosition"]>)}
      >
        <CRadio value="normal">常规（下/右）</CRadio>
        <CRadio value="reverse">反向（上/左）</CRadio>
      </CRadioGroup>
      <CRadioGroup
        value={orientation}
        aria-label="排列方向"
        onChange={(value) => setOrientation(value as "horizontal" | "vertical")}
      >
        <CRadio value="horizontal">横向</CRadio>
        <CRadio value="vertical">纵向</CRadio>
      </CRadioGroup>
      <CRadioGroup
        value={componentOrder}
        aria-label="组件顺序"
        onChange={(value) => setComponentOrder(value as "nav-first" | "items-first")}
      >
        <CRadio value="nav-first">导航在前（TabsNavs → TabsItems）</CRadio>
        <CRadio value="items-first">内容在前（TabsItems → TabsNavs）</CRadio>
      </CRadioGroup>
      <CTabs indicatorPosition={indicatorPosition} orientation={orientation}>
        {componentOrder === "items-first" ? [items, navs] : [navs, items]}
      </CTabs>
    </CSpace>
  );
}
