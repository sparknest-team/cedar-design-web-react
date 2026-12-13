# Built-in themes

```tsx
import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

export default function BrandPreview() {
  const [dark, setDark] = useState(false);
  return <CThemeProvider theme={dark ? Themes.default.dark : Themes.default.light}>
    <label><input type="checkbox" checked={dark} onChange={event => setDark(event.target.checked)} />Dark preset</label>
    <CButton status="primary">{"Preview"}</CButton>
  </CThemeProvider>;
}
```
