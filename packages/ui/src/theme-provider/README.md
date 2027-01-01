# 主题提供者

```tsx
import { useState } from "react";
import type { ThemeProviderProps } from "@cedar-design/ui-react/theme-provider";

export default function LocalAppearance() {
  const [theme, setTheme] = useState<Extract<ThemeProviderProps["theme"], string>>("light");
  return <CThemeProvider theme={theme} tag="section" aria-label="外观">
    <CButton onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
      {theme === "light" ? "浅色" : "深色"}
    </CButton>
  </CThemeProvider>;
}
```
