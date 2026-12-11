import { useState } from "react";

export default function ThemeVariables() {
  const [accent, setAccent] = useState(true);

  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={accent} onValueChange={(next) => setAccent(next === true)}>
        Apply local accent
      </CCheckbox>
      <CSpace wrap size={12}>
        <CButton status="primary">Outside the provider</CButton>
        <CThemeProvider styleVars={accent ? { "--c-button-primary-color": "#8c3e75" } : null}>
          <CButton status="primary">Scoped button</CButton>
        </CThemeProvider>
      </CSpace>
    </CSpace>
  );
}
