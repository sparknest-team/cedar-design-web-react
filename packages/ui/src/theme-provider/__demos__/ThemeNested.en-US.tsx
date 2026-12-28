import { useState, type CSSProperties } from "react";

const regionStyle: CSSProperties = {
  marginTop: 16,
  padding: 16,
  color: "var(--c-sys-color-content-primary)",
  background: "var(--c-sys-color-surface-default)",
  border: "1px solid var(--c-sys-color-border-default)",
};

export default function ThemeNested() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  return (
    <div>
      <CButton onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}>
        Toggle local theme
      </CButton>
      <CThemeProvider theme={theme} style={regionStyle}>
        <p>Outer: {theme}</p>
        <CButton status="primary">Themed button</CButton>
        <CFormItem layout="vertical" hideLabel style={{ marginTop: 12 }}>
          <CSelect
            aria-label="Open popup"
            options={[{ label: "Body popup inherits theme", value: 1 }]}
            placeholder="Open popup"
          />
        </CFormItem>
        <CThemeProvider theme="light" style={regionStyle}>
          <p>Nested light</p>
          <CButton variant="outline">Light button</CButton>
        </CThemeProvider>
      </CThemeProvider>
      <p>Outside is unchanged</p>
    </div>
  );
}
