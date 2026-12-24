# Menu

[API reference](./API.en-US.md)

A submenu follows the reading direction of its trigger. In RTL, press Left to enter the submenu and Right to return to its trigger. Changing direction while the menu is open updates both its placement and arrow keys. Home and End move the caret in an embedded text field.

The popup, option suffix, group title, divider and footer follow the class prefix set by ConfigProvider.

```tsx
import { useState } from "react";

export default function ExportMenu() {
  const [format, setFormat] = useState("CSV");
  return <section>
    <CMenu modelValue={format} options={[
      {label:"CSV", value:"CSV"}, {label:"PDF", value:"PDF"}
    ]} onSelect={value => setFormat(String(value))}
      renderReference={({ bindReference }) => (
        <CSpace wrap size={8}>
          <CButton size="sm" onClick={() => setFormat("CSV")}>Reset format</CButton>
          <CButton size="sm" {...bindReference()}>Export format</CButton>
        </CSpace>
      )} />
    <output>Selected format {format}</output>
  </section>;
}
```

Use `popupMaxHeight` to limit the height of the root and every submenu. `onKeyEscape` runs when Escape requests closing the root menu. If a submenu is open above the root, Escape closes that submenu first.
