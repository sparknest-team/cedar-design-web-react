import { useState } from "react";
import type { MenuOptionData, MenuRenderContext, MenuValue } from "@cedar-design/ui-react/menu";

const status = ({ active }: MenuRenderContext) =>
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

const helpLabel = ({ active }: MenuRenderContext) =>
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
          modelValue={selectedValue}
          onModelValueChange={setSelectedValue}
          options={options}
          hideOnSelect={false}
          submenuTrigger="click"
        >
          <CButton>active in render function</CButton>
        </CMenu>
        <CMenu
          modelValue={selectedValue}
          onModelValueChange={setSelectedValue}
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
          modelValue={selectedValue}
          onModelValueChange={setSelectedValue}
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
