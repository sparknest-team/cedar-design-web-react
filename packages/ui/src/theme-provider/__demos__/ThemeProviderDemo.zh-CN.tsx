import { useState } from "react";

export default function LocalAppearance() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  return (
    <CThemeProvider theme={theme} tag="section" aria-label="外观">
      <CButton onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        {theme === "light" ? "浅色" : "深色"}
      </CButton>
    </CThemeProvider>
  );
}
