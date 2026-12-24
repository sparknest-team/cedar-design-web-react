import { useState } from "react";
import type { MenuOptionData, MenuStrategy } from "@cedar-design/ui-react/menu";

const options: MenuOptionData[] = [
  {
    label: "Action",
    children: [
      {
        label: "Export",
        children: [
          { label: "CSV", value: "csv" },
          { label: "JSON", value: "json" },
        ],
      },
      { label: "Copy", value: "copy" },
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
        aria-label="Positioning strategy"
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
            Toggle while expanded: {strategy}
          </CButton>
        }
      >
        <CButton>Open third-level menu</CButton>
      </CMenu>
      <small>All levels inherit the same positioning strategy. The mount container is controlled separately by popupContainer.</small>
    </CSpace>
  );
}
