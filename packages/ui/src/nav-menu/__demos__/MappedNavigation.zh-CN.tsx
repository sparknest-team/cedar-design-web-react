import { useState } from "react";
import type { NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const fieldNames = {
  key: "id",
  label: "name",
  children: "items",
  disabled: "unavailable",
};

const options: NavMenuOption[] = [
  {
    type: "group",
    name: "工作空间",
    items: [
      { id: 0, name: "概览" },
      {
        id: "projects",
        name: "项目",
        items: [
          { id: "active", name: "进行中" },
          { id: "archived", name: "已归档", unavailable: true },
        ],
      },
    ],
  },
  { type: "divider" },
  { id: "settings", name: "设置" },
  { id: "hidden", name: "隐藏入口", show: false },
];

export default function MappedNavigation() {
  const [disabled, setDisabled] = useState(false);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12, width: 240, maxWidth: "100%" }}>
      <CButton onClick={() => setDisabled((prev) => !prev)}>
        {disabled ? "启用菜单" : "禁用整个菜单"}
      </CButton>
      <CNavMenu
        aria-label="字段映射导航"
        options={options}
        fieldNames={fieldNames}
        disabled={disabled}
        defaultValue={0}
        defaultExpandAll
        style={{ width: "100%" }}
      />
    </div>
  );
}
