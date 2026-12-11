# ConfigProvider

Import `@cedar-design/ui-react/config-provider/style` when migrating imports that use component subpaths. Each component loads its own styles through its style entry.

Wrap the application in an outer ConfigProvider. A nested global provider also configures siblings inside that boundary. React roots are isolated. For server rendering, pass initial settings to the outer provider. Nested global settings take effect on client mount.

Set `prefixCls="shipping"` on a local `ConfigProvider` to target its descendants in your stylesheet. For example, the `PageHeader` title uses `shipping-page-header__title` and inputs inside `Checkbox.Group` use `shipping-checkbox__input`. Changing the prefix preserves the IDs that connect a `Section` to its title and description.

```tsx
import { useState } from "react";

export default function DeliverySettings() {
  const [large, setLarge] = useState(false);
  return <CConfigProvider size={large ? "lg" : "sm"}>
    <button type="button" onClick={() => setLarge(value => !value)}>Change button size</button>
    <CButton>Delivery notifications</CButton>
  </CConfigProvider>;
}
```

Import `configProviderProps` from the package root or the `/config-provider` subpath.

Use `ConfigProviderSlots` for provider children, a loading indicator, and the `renderEmpty` callback. The callback receives the component name.
