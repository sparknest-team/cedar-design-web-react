# Icon

When React 19.2 or later reveals an icon inside an Activity, the current icon appears immediately. Later name changes use the configured transition. Removing custom children also reveals the current registered icon immediately.

Register icon components with the icons prop on IconProvider. The name arrow-left resolves to IconArrowLeft. Children take precedence over the registered name.

Import `@cedar-design/icons-react/style.css` when using `spin` on a standalone SVG icon. Give an icon button its accessible name on the button. When conditional content disappears, Icon shows the current registered glyph. An unregistered name leaves the icon empty.

```tsx
import { useState } from "react";
import { IconProvider } from "@cedar-design/ui-react/icon";

const icons = {
  IconArrowLeft: CIconArrowLeft,
  IconArrowRight: CIconArrowRight,
};

export default function IconDynamicName() {
  const [iconName, setIconName] = useState("arrow-left");
  return (
    <IconProvider icons={icons}>
      <CSpace align="center" size={16}>
        <CButton onClick={() => setIconName((value) => (value === "arrow-left" ? "arrow-right" : "arrow-left"))}>
          Change icon
        </CButton>
        <CIcon role="img" aria-label={iconName} name={iconName} transition={300} size={32} />
      </CSpace>
    </IconProvider>
  );
}
```

Install `@cedar-design/icons-react` to browse the brand icons. Select an icon to copy a standalone component example. [Searchable icon catalog](__demos__/IconCatalogDemo.en-US.tsx)
