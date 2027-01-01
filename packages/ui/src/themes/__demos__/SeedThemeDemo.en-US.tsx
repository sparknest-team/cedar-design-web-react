import { useMemo, useState } from "react";
import { Themes, type ThemeSeed } from "@cedar-design/ui-react/themes";

const seeds = {
  indigo: { primary: "#6366f1", accent: undefined },
  rose: { primary: "#e11d48", accent: undefined },
  dual: { primary: "#eaff68", accent: "#7c3aed" },
} as const;

type SeedKey = keyof typeof seeds;

export default function SeedThemeDemo() {
  const [presetKey, setPresetKey] = useState<SeedKey>("indigo");
  const [radius, setRadius] = useState<Extract<ThemeSeed["radius"], string>>("lg");
  const [dark, setDark] = useState(false);
  const [checked, setChecked] = useState(true);
  const [enabled, setEnabled] = useState(true);

  const seedTheme = useMemo(() => {
    const current = seeds[presetKey];
    return Themes.fromSeed({
      primary: current.primary,
      accent: current.accent,
      mode: dark ? "dark" : "light",
      radius,
    });
  }, [presetKey, radius, dark]);

  return (
    <CSpace direction="column" block size={12}>
      <CSpace wrap align="center" size={12}>
        <CRadioGroup
          aria-label="Seed palette"
          variant="enclosed"
          size="sm"
          value={presetKey}
          options={[
            { label: "Indigo #6366f1", value: "indigo" },
            { label: "Rose #e11d48", value: "rose" },
            { label: "Lime + Violet", value: "dual" },
          ]}
          onChange={next => {
            if (next === "indigo" || next === "rose" || next === "dual") setPresetKey(next);
          }}
        />
        <CRadioGroup
          aria-label="Corner preset"
          variant="enclosed"
          size="sm"
          value={radius}
          options={[
            { label: "sm", value: "sm" },
            { label: "md", value: "md" },
            { label: "lg", value: "lg" },
            { label: "pill", value: "pill" },
          ]}
          onChange={next => {
            if (next === "sm" || next === "md" || next === "lg" || next === "pill") setRadius(next);
          }}
        />
        <CCheckbox checked={dark} onChange={next => setDark(next === true)}>
          Dark mode
        </CCheckbox>
      </CSpace>

      <CThemeProvider
        theme={seedTheme}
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
          Themes.fromSeed dynamic brand preview
        </div>
        <div style={{ marginBottom: 14, fontSize: 13, color: "var(--c-sys-color-content-secondary)" }}>
          Automatically derives 10-step OKLCH ramps, selection surfaces, and accessible contrast ink on solid primary buttons.
        </div>
        <CSpace wrap align="center" size={10}>
          <CButton status="primary">Auto-contrast action</CButton>
          <CButton status="primary" variant="tonal">
            Tonal action
          </CButton>
          <CButton status="primary" variant="outline">
            Outline action
          </CButton>
          <CCheckbox checked={checked} onChange={next => setChecked(next === true)}>
            Selection accent
          </CCheckbox>
          <CSwitch value={enabled} aria-label="Switch preview" onChange={next => setEnabled(next === true)} />
        </CSpace>
      </CThemeProvider>
    </CSpace>
  );
}
