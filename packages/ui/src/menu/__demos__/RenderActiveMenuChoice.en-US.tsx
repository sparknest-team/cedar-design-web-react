import { useState } from "react";
import type { MenuOptionData, MenuProps, MenuValue } from "@cedar-design/ui-react/menu";

const status = ({ active }: Parameters<NonNullable<MenuProps["optionExtra"]>>[0]) =>
  active ? "Current item selected" : "Current item unselected";

const options: MenuOptionData[] = [
  {
    label: "Settings",
    value: "settings",
    extra: status,
    children: [
      { label: "Account", value: "account", extra: status },
      { label: "Notification", value: "notifications", extra: status },
    ],
  },
  { label: "Help", value: "help", extra: status },
];

const helpLabel = ({ active }: Parameters<NonNullable<MenuProps["optionExtra"]>>[0]) =>
  active ? "Help (selected)" : "Help (unselected, visually highlighted)";

export default function RenderActiveMenuChoice() {
  const [selectedValue, setSelectedValue] = useState<MenuValue>("account");

  return (
    <>
      <p>
        Current value: {String(selectedValue)}. Account is selected by default. Settings is on the active path, but active=false.
      </p>
      <CSpace wrap>
        <CMenu
          value={selectedValue}
          onChange={setSelectedValue}
          options={options}
          hideOnSelect={false}
          submenuTrigger="click"
        >
          <CButton>active in render function</CButton>
        </CMenu>
        <CMenu
          value={selectedValue}
          onChange={setSelectedValue}
          options={options}
          hideOnSelect={false}
          submenuTrigger="click"
          optionExtra={({ active }) => (
            <CTag status={active ? "primary" : "default"}>
              {active ? "Current item selected" : "Current item unselected"}
            </CTag>
          )}
        >
          <CButton>active in optionExtra</CButton>
        </CMenu>
        <CMenu
          value={selectedValue}
          onChange={setSelectedValue}
          hideOnSelect={false}
          content={
            <>
              <CMenuOption value="account">
                {({ active }) => <>Account: {active ? "Selected" : "Unselected"}</>}
              </CMenuOption>
              <CMenuOption value="help" label={helpLabel} highlight />
            </>
          }
        >
          <CButton>Custom items and highlight</CButton>
        </CMenu>
      </CSpace>
    </>
  );
}
