# 内置主题

```tsx
import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

export default function BrandPreview() {
  const [dark, setDark] = useState(false);
  return <CThemeProvider theme={dark ? Themes.default.dark : Themes.default.light}>
    <label><input type="checkbox" checked={dark} onChange={event => setDark(event.target.checked)} />深色预设</label>
    <CButton status="primary">{"预览"}</CButton>
  </CThemeProvider>;
}
```
