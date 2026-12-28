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
        切换局部主题
      </CButton>
      <CThemeProvider theme={theme} style={regionStyle}>
        <p>外层主题 {theme}</p>
        <CButton status="primary">主题按钮</CButton>
        <CFormItem layout="vertical" hideLabel style={{ marginTop: 12 }}>
          <CSelect
            aria-label="打开弹层"
            options={[{ label: "挂载到 body 的弹层继承主题", value: 1 }]}
            placeholder="打开弹层"
          />
        </CFormItem>
        <CThemeProvider theme="light" style={regionStyle}>
          <p>嵌套亮色</p>
          <CButton variant="outline">亮色按钮</CButton>
        </CThemeProvider>
      </CThemeProvider>
      <p>外部保持原主题</p>
    </div>
  );
}
