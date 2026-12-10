import { useState } from "react";

export default function ThemeVariables() {
  const [accent, setAccent] = useState(true);

  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={accent} onValueChange={(next) => setAccent(next === true)}>
        应用局部强调色
      </CCheckbox>
      <CSpace wrap size={12}>
        <CButton status="primary">外部按钮</CButton>
        <CThemeProvider styleVars={accent ? { "--c-button-primary-color": "#8c3e75" } : null}>
          <CButton status="primary">局部按钮</CButton>
        </CThemeProvider>
      </CSpace>
    </CSpace>
  );
}
