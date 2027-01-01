import { useState } from "react";
import type { MenuOptionData, MenuProps, MenuValue } from "@cedar-design/ui-react/menu";

const status = ({ active }: Parameters<NonNullable<MenuProps["optionExtra"]>>[0]) => (active ? "当前项已选中" : "当前项未选中");

const options: MenuOptionData[] = [
  {
    label: "设置",
    value: "settings",
    extra: status,
    children: [
      { label: "账户", value: "account", extra: status },
      { label: "通知", value: "notifications", extra: status },
    ],
  },
  { label: "帮助", value: "help", extra: status },
];

const helpLabel = ({ active }: Parameters<NonNullable<MenuProps["optionExtra"]>>[0]) =>
  active ? "帮助（已选中）" : "帮助（未选中，仅视觉强调）";

export default function RenderActiveMenuChoice() {
  const [selectedValue, setSelectedValue] = useState<MenuValue>("account");

  return (
    <>
      <p>
        当前值：{String(selectedValue)}。默认选中“账户”；父分支“设置”处于选中路径，但 active=false。
      </p>
      <CSpace wrap>
        <CMenu
          value={selectedValue}
          onChange={setSelectedValue}
          options={options}
          hideOnSelect={false}
          submenuTrigger="click"
        >
          <CButton>渲染函数中的 active</CButton>
        </CMenu>
        <CMenu
          value={selectedValue}
          onChange={setSelectedValue}
          options={options}
          hideOnSelect={false}
          submenuTrigger="click"
          optionExtra={({ active }) => (
            <CTag status={active ? "primary" : "default"}>
              {active ? "当前项已选中" : "当前项未选中"}
            </CTag>
          )}
        >
          <CButton>渲染属性中的 active</CButton>
        </CMenu>
        <CMenu
          value={selectedValue}
          onChange={setSelectedValue}
          hideOnSelect={false}
          content={
            <>
              <CMenuOption value="account">
                {({ active }) => <>账户：{active ? "已选中" : "未选中"}</>}
              </CMenuOption>
              <CMenuOption value="help" label={helpLabel} highlight />
            </>
          }
        >
          <CButton>自定义子项与 highlight</CButton>
        </CMenu>
      </CSpace>
    </>
  );
}
