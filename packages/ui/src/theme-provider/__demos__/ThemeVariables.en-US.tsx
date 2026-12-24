import { useState } from "react";

export default function ThemeVariables() {
  const [active, setActive] = useState(true);

  return (
    <div>
      <CButton variant="outline" onClick={() => setActive((value) => !value)}>
        Toggle local variables
      </CButton>
      <CThemeProvider
        tag="section"
        styleVars={active ? { "--c-demo-color": "teal" } : null}
      >
        <p style={{ color: "var(--c-demo-color, currentColor)" }}>Local color</p>
        <CThemeProvider styleVars={{ "--c-demo-color": "coral" }}>
          <p style={{ color: "var(--c-demo-color)" }}>Nested override</p>
        </CThemeProvider>
      </CThemeProvider>
      <p>Outside remains unchanged</p>
    </div>
  );
}
