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
            background: "var(--c-color-fill-2)",
            border: "1px solid var(--c-color-border-2)",
          }}
        >
          <div style={{ marginBottom: 8, color: "var(--c-color-text-1)" }}>Theme preview</div>
          <div style={{ marginBottom: 16, color: "var(--c-color-text-3)" }}>
            The primary button and semantic text follow ThemeProvider changes.
          </div>
          <CSpace wrap align="center">
            <CButton status="primary">Primary</CButton>
            <CButton>Default</CButton>
            <span style={{ color: "var(--c-color-primary)" }}>primary</span>
            <span style={{ color: "var(--c-color-success)" }}>success</span>
            <span style={{ color: "var(--c-color-warning)" }}>warning</span>
          </CSpace>
        </div>
      </CSpace>
    </CThemeProvider>
  );
}
