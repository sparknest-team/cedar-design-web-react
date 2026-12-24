import { useState } from "react";

export default function ThemeVariables() {
  const [active, setActive] = useState(true);

  return (
    <div>
      <CButton variant="outline" onClick={() => setActive((value) => !value)}>
        切换局部变量
      </CButton>
      <CThemeProvider
        tag="section"
        styleVars={active ? { "--c-demo-color": "teal" } : null}
      >
        <p style={{ color: "var(--c-demo-color, currentColor)" }}>局部颜色</p>
        <CThemeProvider styleVars={{ "--c-demo-color": "coral" }}>
          <p style={{ color: "var(--c-demo-color)" }}>嵌套覆盖</p>
        </CThemeProvider>
      </CThemeProvider>
      <p>外部不受影响</p>
    </div>
  );
}
