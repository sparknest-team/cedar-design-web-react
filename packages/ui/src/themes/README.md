# 内置主题

```tsx
import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

type Family = "default" | "maple";
export default function BrandPreview() {
  const [family, setFamily] = useState<Family>("default");
  return <CThemeProvider theme={Themes[family].light}>
    <select aria-label="配色主题" value={family} onChange={event => setFamily(event.target.value as Family)}>
      <option value="default">默认</option>
      <option value="maple">Maple</option>
    </select>
    <CButton status="primary">{"预览"}</CButton>
  </CThemeProvider>;
}
```
