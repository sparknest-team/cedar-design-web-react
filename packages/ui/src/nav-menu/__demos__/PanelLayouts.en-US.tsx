import { useState } from "react";
import type { NavMenuPopupLayout } from "@cedar-design/ui-react/nav-menu";

const layouts: { value: NavMenuPopupLayout; label: string }[] = [
  { value: "dropdown", label: "Dropdown" },
  { value: "full-width", label: "Full width" },
  { value: "full-height", label: "Full height" },
  { value: "full", label: "Fill remaining viewport" },
];

export default function PanelLayouts() {
  const [layout, setLayout] = useState<NavMenuPopupLayout>("dropdown");
  const [note, setNote] = useState("");

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CRadioGroup
        aria-label="Panel layout"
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
      <CNavMenu mode="horizontal" aria-label="Workspace tools">
        <CNavMenuItem
          name="note"
          label="Workspace note"
          popupLayout={layout}
          content={({ close }) => (
            <CSpace direction="column" style={{ padding: 16, width: "100%" }}>
              <CInput
                value={note}
                onValueChange={(next) => setNote(next ?? "")}
                placeholder="Enter workspace note"
                aria-label="Note"
              />
              <CButton onClick={close}>Close panel</CButton>
            </CSpace>
          )}
        />
      </CNavMenu>
      <p style={{ margin: 0 }}>{note || "No note yet"}</p>
    </CSpace>
  );
}
