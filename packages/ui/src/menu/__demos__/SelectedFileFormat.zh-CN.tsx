import { useState } from "react";
import type { MenuOptionData, MenuValue } from "@cedar-design/ui-react/menu";

const options: MenuOptionData[] = [
  { label: "编辑", value: "edit" },
  { label: "复制", value: "copy" },
  { label: "删除", value: "delete" },
];

export default function SelectedFileFormat() {
  const [active, setActive] = useState<MenuValue>("edit");
  const [selectedLabel, setSelectedLabel] = useState("编辑");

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
        <CButton>{selectedLabel || "请选择操作"}</CButton>
      </CMenu>
      <span>
        当前值：{String(active || "-")}，最近选择：{selectedLabel || "-"}
      </span>
    </CSpace>
  );
}
