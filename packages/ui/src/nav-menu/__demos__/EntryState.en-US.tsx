import { useState } from "react";
import type { NavMenuKey, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "Numeric zero" },
  { key: "", label: "Empty string" },
  { key: "account", label: "Account" },
];

export default function EntryState() {
  const [value, setValue] = useState<NavMenuKey | null>(null);
  const [activeItem, setActiveItem] = useState<NavMenuKey | null>(null);
  const [highlight, setHighlight] = useState<boolean | undefined>(undefined);

  const highlightText = highlight === undefined ? "Follow application active" : String(highlight);

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CSpace wrap align="center">
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Emphasis mode"
          value={highlight === undefined ? "auto" : String(highlight)}
          options={[
            { label: "Follow application state", value: "auto" },
            { label: "Always emphasize", value: "true" },
            { label: "Remove emphasis", value: "false" },
          ]}
          onValueChange={(next) =>
            setHighlight(next === "true" ? true : next === "false" ? false : undefined)
          }
        />
        <CButton size="sm" onClick={() => setValue(null)}>Clear main value</CButton>
        <CButton size="sm" onClick={() => setValue("missing")}>Set unmatched value</CButton>
      </CSpace>
      <p>
        Standalone trigger value: {JSON.stringify(value)}; highlight: {highlightText}.
      </p>
      <CNavMenu aria-label="Standalone trigger state" mode="horizontal" style={{ width: "100%", minWidth: 0 }}>
        <CNavMenuItem
          value={value}
          onValueChange={setValue}
          options={options}
          highlight={highlight}
        >
          {({ active, open }) => (
            <>
              <span className="c-nav-menu__label">
                Standalone trigger active={String(active)} / open={String(open)}
              </span>
              <span aria-hidden="true" className="c-nav-menu__arrow">
                ⌄
              </span>
            </>
          )}
        </CNavMenuItem>
      </CNavMenu>
      <p>
        Named current trigger: {activeItem ?? "None"}. Opening the panel alone preserves activeItem; it switches only after selecting a leaf.
      </p>
      <CNavMenu
        aria-label="Named trigger state"
        activeItem={activeItem}
        onActiveItemChange={setActiveItem}
        mode="horizontal"
        style={{ width: "100%", minWidth: 0 }}
      >
        <CNavMenuItem name="first" options={options}>
          {({ active, open }) => (
            <>
              <span className="c-nav-menu__label">
                First trigger active={String(active)} / open={String(open)}
              </span>
              <span aria-hidden="true" className="c-nav-menu__arrow">
                ⌄
              </span>
            </>
          )}
        </CNavMenuItem>
        <CNavMenuItem name="second" options={options}>
          {({ active, open }) => (
            <>
              <span className="c-nav-menu__label">
                Second trigger active={String(active)} / open={String(open)}
              </span>
              <span aria-hidden="true" className="c-nav-menu__arrow">
                ⌄
              </span>
            </>
          )}
        </CNavMenuItem>
      </CNavMenu>
    </CSpace>
  );
}
