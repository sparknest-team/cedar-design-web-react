import { useState } from "react";
import type { MenuOptionData, MenuValue } from "@cedar-design/ui-react/menu";

const options: MenuOptionData[] = [
  { label: "Edit", value: "edit" },
  { label: "Copy", value: "copy" },
  { label: "Remove", value: "delete" },
];

export default function SelectedFileFormat() {
  const [active, setActive] = useState<MenuValue>("edit");
  const [selectedLabel, setSelectedLabel] = useState("Edit");

  return (
    <CSpace direction="column">
      <CMenu
        modelValue={active}
        onModelValueChange={setActive}
        options={options}
        onSelect={(_value, option) => {
          setSelectedLabel(String(option.label ?? ""));
        }}
      >
        <CButton>{selectedLabel || "Select an action"}</CButton>
      </CMenu>
      <span>
        Current value: {String(active || "-")}, Recently selected: {selectedLabel || "-"}
      </span>
    </CSpace>
  );
}
