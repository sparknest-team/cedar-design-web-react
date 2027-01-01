import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

type Brand = "default" | "firefly";

export default function ThemesDemo() {
  const [brand, setBrand] = useState<Brand>("default");
  const [dark, setDark] = useState(false);
  const [notify, setNotify] = useState(true);
  const mode = dark ? "dark" : "light";

  return (
    <CSpace direction="column" block size={12}>
      <CSpace wrap align="center" size={12}>
        <CRadioGroup
          aria-label="Brand preset"
          variant="enclosed"
          size="sm"
          value={brand}
          options={[
            { label: "Default Teal", value: "default" },
            { label: "Firefly", value: "firefly" },
          ]}
          onChange={next => setBrand(next === "firefly" ? "firefly" : "default")}
        />
        <CCheckbox checked={dark} onChange={next => setDark(next === true)}>
          Dark mode
        </CCheckbox>
      </CSpace>

      <CThemeProvider
        theme={Themes[brand][mode]}
        tag="section"
        style={{
          padding: 16,
          borderRadius: "var(--c-sys-radius-md)",
          color: "var(--c-sys-color-content-primary)",
          background: "var(--c-sys-color-surface-page)",
          border: "1px solid var(--c-sys-color-border-default)",
        }}
      >
        <div style={{ marginBottom: 6, fontWeight: 600, color: "var(--c-sys-color-content-primary)" }}>
          Built-in brand and mode preview
        </div>
        <div style={{ marginBottom: 14, fontSize: 13, color: "var(--c-sys-color-content-secondary)" }}>
          Primary actions, auxiliary buttons, selection accents, and semantic copy update across the ThemeProvider boundary.
        </div>
        <CSpace wrap align="center" size={10}>
          <CButton status="primary">Primary</CButton>
          <CButton status="secondary">Secondary</CButton>
          <CButton status="tertiary">Tertiary</CButton>
          <CTag status="primary" variant="tonal">
            Brand tag
          </CTag>
          <CSwitch value={notify} aria-label="Enable notifications" onChange={next => setNotify(next === true)} />
        </CSpace>
      </CThemeProvider>
    </CSpace>
  );
}
