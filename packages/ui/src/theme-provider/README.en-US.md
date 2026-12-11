# Theme provider

```tsx
import { useState } from "react";
import { type ThemeProviderMode } from "@cedar-design/ui-react/theme-provider";

export default function LocalAppearance() {
  const [theme, setTheme] = useState<ThemeProviderMode>("light");
  return <CThemeProvider theme={theme} tag="section" aria-label="Appearance">
    <CButton onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      {theme === "light" ? "Light" : "Dark"}
    </CButton>
  </CThemeProvider>;
}
```
