import { useState } from "react";
import type { TabsProps } from "@cedar-design/ui-react/tabs";

export default function Trigger() {
  const [trigger, setTrigger] = useState<NonNullable<TabsProps["trigger"]>>("click");

  return (
    <>
      <CRadioGroup
        value={trigger}
        aria-label="Trigger mode"
        onChange={(value) => setTrigger(value as NonNullable<TabsProps["trigger"]>)}
      >
        <CRadio value="click">click</CRadio>
        <CRadio value="hover">hover</CRadio>
      </CRadioGroup>
      <CTabs defaultValue="1" trigger={trigger}>
        <CTabsNavs>
          <CTabNav name="1" title="Tab 1" />
          <CTabNav name="2" title="Tab 2" />
          <CTabNav name="3" title="Tab 3" />
        </CTabsNavs>
        <CTabsItems>
          <CTabItem name="1">Content of Tab Panel 1</CTabItem>
          <CTabItem name="2">Content of Tab Panel 2</CTabItem>
          <CTabItem name="3">Content of Tab Panel 3</CTabItem>
        </CTabsItems>
      </CTabs>
    </>
  );
}
