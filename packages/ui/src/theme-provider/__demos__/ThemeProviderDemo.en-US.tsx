import { useState } from "react";

export default function LocalAppearance() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  return (
    <CThemeProvider theme={theme} tag="section" aria-label="Appearance">
      <CButton onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        {theme === "light" ? "Light" : "Dark"}
      </CButton>
    </CThemeProvider>
  );
}
