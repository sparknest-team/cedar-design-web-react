import { useId, useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

const panel = {
  padding: 12,
  background: "var(--c-sys-color-surface-page)",
  color: "var(--c-sys-color-content-primary)",
};

const boundaryOptions = [
  { label: "Inherit", value: "inherit" },
  { label: "Light boundary", value: "light" },
];

const destinationOptions = [
  { label: "Separate container", value: "separate" },
  { label: "body", value: "body" },
  { label: "Inline", value: "inline" },
];

export default function ThemeNested() {
  const hostId = "theme-popup-" + useId().replace(/:/g, "");
  const [boundary, setBoundary] = useState<"inherit" | "light">("inherit");
  const [override, setOverride] = useState(true);
  const [destination, setDestination] = useState<"body" | "separate" | "inline">("separate");
  const [selected, setSelected] = useState("");
  const popupContainer = destination === "inline" ? false : destination === "separate" ? "#" + hostId : undefined;

  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap align="center" size={12}>
        <CSpace align="center" size={6}>
          <span>Nested theme</span>
          <CSelect
            aria-label="Nested theme"
            value={boundary}
            options={boundaryOptions}
            clearable={false}
            style={{ width: 140 }}
            onValueChange={(next) => setBoundary(next === "light" ? "light" : "inherit")}
          />
        </CSpace>
        <CSpace align="center" size={6}>
          <span>Popup destination</span>
          <CSelect
            aria-label="Popup destination"
            value={destination}
            options={destinationOptions}
            clearable={false}
            style={{ width: 170 }}
            onValueChange={(next) => {
              if (next === "body" || next === "separate" || next === "inline") setDestination(next);
            }}
          />
        </CSpace>
        <CCheckbox checked={override} onValueChange={(next) => setOverride(next === true)}>
          Use nested accent
        </CCheckbox>
      </CSpace>
      <CThemeProvider theme={Themes.default.dark} styleVars={{ "--c-button-primary-color": "#00657f" }}
        tag="section" aria-label="Outer theme" style={panel}>
        <p>Dark brand preset</p>
        <CThemeProvider theme={boundary === "inherit" ? undefined : "light"}
          styleVars={override ? { "--c-button-primary-color": "#8c3e75" } : null}
          tag="section" aria-label="Nested preview" style={panel}>
          <CMenu trigger="click" popupContainer={popupContainer}
            options={[{ value: "review", label: "Review" }]}
            onSelect={() => setSelected("Review selected")}>
            <CButton status="primary">Theme menu</CButton>
          </CMenu>
          <output aria-live="polite" style={{ marginInlineStart: 8 }}>{selected}</output>
        </CThemeProvider>
      </CThemeProvider>
      <div id={hostId} data-theme-demo-destination="" />
    </CSpace>
  );
}
