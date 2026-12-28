import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

export default function ThemesDemo() {
  const [currentTheme, setCurrentTheme] = useState(Themes.default.light);

  return (
    <CThemeProvider theme={currentTheme}>
      <CSpace direction="column" block>
        <CSpace wrap>
          <CButton status="primary" onClick={() => setCurrentTheme(Themes.default.light)}>
            Default light theme
          </CButton>
          <CButton status="primary" onClick={() => setCurrentTheme(Themes.default.dark)}>
            Default dark theme
          </CButton>
        </CSpace>

        <div
          style={{
            padding: 16,
            borderRadius: "var(--c-border-radius-md)",
            background: "var(--c-sys-color-fill-subtle)",
            border: "1px solid var(--c-sys-color-border-default)",
          }}
        >
          <div style={{ marginBottom: 8, color: "var(--c-sys-color-content-primary)" }}>Theme preview</div>
          <div style={{ marginBottom: 16, color: "var(--c-sys-color-content-tertiary)" }}>
            The primary button and semantic text follow ThemeProvider changes.
          </div>
          <CSpace wrap align="center">
            <CButton status="primary">Primary</CButton>
            <CButton>Default</CButton>
            <span style={{ color: "var(--c-sys-color-action-primary)" }}>primary</span>
            <span style={{ color: "var(--c-sys-color-status-success)" }}>success</span>
            <span style={{ color: "var(--c-sys-color-status-warning)" }}>warning</span>
          </CSpace>
        </div>
      </CSpace>
    </CThemeProvider>
  );
}
