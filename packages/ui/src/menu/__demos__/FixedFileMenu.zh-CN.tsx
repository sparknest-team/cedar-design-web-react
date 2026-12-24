import { useState } from "react";
import type { MenuOptionData, MenuStrategy } from "@cedar-design/ui-react/menu";

const options: MenuOptionData[] = [
  {
    label: "操作",
    children: [
      {
        label: "导出",
        children: [
          { label: "CSV", value: "csv" },
          { label: "JSON", value: "json" },
        ],
      },
      { label: "复制", value: "copy" },
    ],
  },
];

export default function FixedFileMenu() {
  const [strategy, setStrategy] = useState<MenuStrategy>("fixed");

  return (
    <CSpace direction="column">
      <CRadioGroup
        value={strategy}
        variant="enclosed"
        size="sm"
        aria-label="定位策略"
        options={[
          { label: "fixed", value: "fixed" },
          { label: "absolute", value: "absolute" },
        ]}
        onValueChange={(next) => {
          if (next === "fixed" || next === "absolute") setStrategy(next);
        }}
      />
      <CMenu
        strategy={strategy}
        options={options}
        submenuTrigger="click"
        footer={
          <CButton
            variant="text"
            onClick={(event) => {
              event.stopPropagation();
              setStrategy((prev) => (prev === "fixed" ? "absolute" : "fixed"));
            }}
          >
            展开时切换：{strategy}
          </CButton>
        }
      >
        <CButton>打开三级菜单</CButton>
      </CMenu>
      <small>所有层级继承同一定位策略；挂载容器仍由 popupContainer 单独控制。</small>
    </CSpace>
  );
}
