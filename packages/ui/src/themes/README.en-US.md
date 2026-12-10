# Built-in themes

```tsx
import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

type Family = "default" | "maple";
export default function BrandPreview() {
  const [family, setFamily] = useState<Family>("default");
  return <CThemeProvider theme={Themes[family].light}>
    <select aria-label="Color theme" value={family} onChange={event => setFamily(event.target.value as Family)}>
      <option value="default">Default</option>
      <option value="maple">Maple</option>
    </select>
    <CButton status="primary">{"Preview"}</CButton>
  </CThemeProvider>;
}
```
