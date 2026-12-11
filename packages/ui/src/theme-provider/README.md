# 主题提供者

```tsx
import { useState } from "react";
import { type ThemeProviderMode } from "@cedar-design/ui-react/theme-provider";

export default function LocalAppearance() {
  const [theme, setTheme] = useState<ThemeProviderMode>("light");
  return <CThemeProvider theme={theme} tag="section" aria-label="外观">
    <CButton onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      {theme === "light" ? "浅色" : "深色"}
    </CButton>
  </CThemeProvider>;
}
```
