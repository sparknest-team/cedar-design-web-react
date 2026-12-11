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
    name: "Workspace",
    items: [
      { id: 0, name: "Overview" },
      {
        id: "projects",
        name: "Projects",
        items: [
          { id: "active", name: "Active" },
          { id: "archived", name: "Archived", unavailable: true },
        ],
      },
    ],
  },
  { type: "divider" },
  { id: "settings", name: "Settings" },
  { id: "hidden", name: "Hidden entry", show: false },
];

export default function MappedNavigation() {
  const [disabled, setDisabled] = useState(false);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 12, width: 240, maxWidth: "100%" }}>
      <CButton onClick={() => setDisabled((prev) => !prev)}>
        {disabled ? "Enable menu" : "Disable entire menu"}
      </CButton>
      <CNavMenu
        aria-label="Field-mapped navigation"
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
