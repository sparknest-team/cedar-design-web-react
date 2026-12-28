import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "All categories" },
  { key: "design", label: "Design" },
  { key: "development", label: "Development" },
];

export default function ItemLabelShared() {
  const [activeItem, setActiveItem] = useState<NavMenuKey | null>(null);
  const [automatic, setAutomatic] = useState<NavMenuKey | null>(null);
  const [fixed, setFixed] = useState<NavMenuKey | null>(null);
  const [manual, setManual] = useState<NavMenuKey | null>(null);
  const [manualLabel, setManualLabel] = useState("Manual title");
  const [appliedValue, setAppliedValue] = useState<NavMenuKey | null>(null);

  const automaticLabel = String(options.find((option) => option.key === automatic)?.label ?? "Not selected");
  const fixedLabel = String(options.find((option) => option.key === fixed)?.label ?? "Not selected");
  const selectedLabel = String(options.find((option) => option.key === manual)?.label ?? "Not selected");
  const pending = manual !== appliedValue;

  function applyLabel() {
    if (manual === null) return;
    setManualLabel(`Active: ${selectedLabel}`);
    setAppliedValue(manual);
  }

  function reset() {
    setManual(null);
    setAppliedValue(null);
    setManualLabel("Manual title");
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        minWidth: 0,
        gap: 16,
        minHeight: 220,
      }}
    >
      <CNavMenu
        aria-label="Shared active trigger titles"
        activeItem={activeItem}
        onActiveItemChange={setActiveItem}
        mode="horizontal"
      >
        <CNavMenuItem
          value={automatic}
          onValueChange={setAutomatic}
          name="automatic"
          label="Automatic title"
          options={options}
        />
        <CNavMenuItem value={fixed} onValueChange={setFixed} name="fixed" options={options}>
          <span className="c-nav-menu__label">Fixed title</span>
          <span aria-hidden="true" className="c-nav-menu__arrow">
            ⌄
          </span>
        </CNavMenuItem>
        <CNavMenuItem value={manual} onValueChange={setManual} name="manual" options={options}>
          <span className="c-nav-menu__label">{manualLabel}</span>
          <span aria-hidden="true" className="c-nav-menu__arrow">
            ⌄
          </span>
        </CNavMenuItem>
      </CNavMenu>

      <div style={{ display: "grid", gap: 8 }} aria-live="polite">
        <p style={{ margin: 0 }}>
          <strong>Automatic title: </strong>After selection, the trigger displays “{automaticLabel}”.
        </p>
        <p style={{ margin: 0 }}>
          <strong>Fixed title: </strong>The trigger always displays “Fixed title”. Current selection: “{fixedLabel}”.
        </p>
        <p style={{ margin: 0 }}>
          <strong>Manual title: </strong>Current selection “{selectedLabel}”, trigger display “{manualLabel}”.
          {pending && <span> Selection has not been applied to the title.</span>}
        </p>
      </div>

      <CSpace wrap>
        <CButton disabled={!pending || manual === null} onClick={applyLabel}>
          {pending ? `Apply manual title: ${selectedLabel}` : "Manual title synced"}
        </CButton>
        <CButton onClick={reset}>Reset manual title</CButton>
      </CSpace>

      <p style={{ margin: 0, color: "var(--c-sys-color-content-tertiary)" }}>
        Active trigger: {activeItem ?? "None"}. Opening a trigger keeps the active state; selecting a leaf updates the shared highlight while each panel retains its own value.
      </p>
    </div>
  );
}
