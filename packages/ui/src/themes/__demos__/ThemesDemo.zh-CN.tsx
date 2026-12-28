import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

export default function ThemesDemo() {
  const [currentTheme, setCurrentTheme] = useState(Themes.default.light);

  return (
    <CThemeProvider theme={currentTheme}>
      <CSpace direction="column" block>
        <CSpace wrap>
          <CButton status="primary" onClick={() => setCurrentTheme(Themes.default.light)}>
            默认亮色
          </CButton>
          <CButton status="primary" onClick={() => setCurrentTheme(Themes.default.dark)}>
            默认暗色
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
          <div style={{ marginBottom: 8, color: "var(--c-sys-color-content-primary)" }}>主题预览</div>
          <div style={{ marginBottom: 16, color: "var(--c-sys-color-content-tertiary)" }}>
            主色按钮与语义文字会随 ThemeProvider 变化。
          </div>
          <CSpace wrap align="center">
            <CButton status="primary">主要按钮</CButton>
            <CButton>默认按钮</CButton>
            <span style={{ color: "var(--c-sys-color-action-primary)" }}>主色</span>
            <span style={{ color: "var(--c-sys-color-status-success)" }}>成功</span>
            <span style={{ color: "var(--c-sys-color-status-warning)" }}>警告</span>
          </CSpace>
        </div>
      </CSpace>
    </CThemeProvider>
  );
}
