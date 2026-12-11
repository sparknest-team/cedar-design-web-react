import { useState } from "react";
import type { NavMenuPopupLayout } from "@cedar-design/ui-react/nav-menu";

const layouts: { value: NavMenuPopupLayout; label: string }[] = [
  { value: "dropdown", label: "下拉" },
  { value: "full-width", label: "全宽" },
  { value: "full-height", label: "全高" },
  { value: "full", label: "填充剩余视口" },
];

export default function PanelLayouts() {
  const [layout, setLayout] = useState<NavMenuPopupLayout>("dropdown");
  const [note, setNote] = useState("");

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CRadioGroup
        aria-label="面板布局"
        value={layout}
        onValueChange={(next) => {
          if (
            next === "dropdown" ||
            next === "full-width" ||
            next === "full-height" ||
            next === "full"
          ) {
            setLayout(next);
          }
        }}
      >
        {layouts.map((option) => (
          <CRadio key={option.value} value={option.value}>
            {option.label}
          </CRadio>
        ))}
      </CRadioGroup>
      <CNavMenu mode="horizontal" aria-label="工作区工具">
        <CNavMenuItem
          name="note"
          label="工作区备注"
          popupLayout={layout}
          content={({ close }) => (
            <CSpace direction="column" style={{ padding: 16, width: "100%" }}>
              <CInput
                value={note}
                onValueChange={(next) => setNote(next ?? "")}
                placeholder="输入工作区备注"
                aria-label="备注"
              />
              <CButton onClick={close}>关闭面板</CButton>
            </CSpace>
          )}
        />
      </CNavMenu>
      <p style={{ margin: 0 }}>{note || "暂无备注"}</p>
    </CSpace>
  );
}
