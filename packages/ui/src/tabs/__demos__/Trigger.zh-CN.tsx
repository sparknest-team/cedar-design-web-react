import { useState } from "react";
import type { TabsProps } from "@cedar-design/ui-react/tabs";

export default function Trigger() {
  const [trigger, setTrigger] = useState<NonNullable<TabsProps["trigger"]>>("click");

  return (
    <>
      <CRadioGroup
        value={trigger}
        aria-label="切换触发方式"
        onChange={(value) => setTrigger(value as NonNullable<TabsProps["trigger"]>)}
      >
        <CRadio value="click">点击（click）</CRadio>
        <CRadio value="hover">悬浮（hover）</CRadio>
      </CRadioGroup>
      <CTabs defaultValue="1" trigger={trigger}>
        <CTabsNavs>
          <CTabNav name="1" title="标签 1" />
          <CTabNav name="2" title="标签 2" />
          <CTabNav name="3" title="标签 3" />
        </CTabsNavs>
        <CTabsItems>
          <CTabItem name="1">标签面板 1 内容</CTabItem>
          <CTabItem name="2">标签面板 2 内容</CTabItem>
          <CTabItem name="3">标签面板 3 内容</CTabItem>
        </CTabsItems>
      </CTabs>
    </>
  );
}
