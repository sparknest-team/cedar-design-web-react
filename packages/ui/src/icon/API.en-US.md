## Icon API

Import `Icon`, `IconProvider`, `IconProps`, and `IconInstance` from `@cedar-design/ui-react/icon`, and import `@cedar-design/ui-react/icon/style` alongside the component. `Icon` renders a native `span` and forwards standard HTML attributes.

### Icon Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | - | Kebab-case icon name resolved against the nearest `IconProvider`. Supplied `children` take precedence, and an unregistered name renders an empty `span`. |
| `size` | `number \| string` | - | Icon size; numbers and numeric strings are treated as pixels (`px`), while CSS lengths supply other units. |
| `color` | `string` | - | Icon color; SVGs using `currentColor` inherit this color. |
| `rotate` | `number` | - | Static rotation angle in degrees (`deg`). |
| `spin` | `boolean` | `false` | Enables continuous rotation; the built-in spin animation respects `prefers-reduced-motion: reduce`. |
| `transition` | `number \| string` | `0` | Transition duration in milliseconds for named glyph changes (number or numeric string). |
| `animationClass` | `string` | - | Replaces the default transition class (`'c-icon--shrinking'`) applied during named glyph switches. |
| `role` | `AriaRole` | - | Native ARIA role; name standalone informative artwork with `role="img"` and an accessible label. |
| `aria-label` | `string` | - | Accessible label for standalone informative icons. |
| `aria-labelledby` | `string` | - | Element ID reference naming standalone informative icons. |
| `aria-hidden` | `Booleanish` | - | Hide decorative glyphs inside buttons with `aria-hidden="true"` and provide the action name on the button itself. |

### Icon Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom React glyph content (such as an imported SVG component); takes precedence over `name`. |

### Icon Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLSpanElement>) => void` | Receives clicks on the rendered `span` and its DOM descendants; a control portalled elsewhere retains its own click behavior. |

### Icon Ref

`ref` (`IconInstance`, `HTMLSpanElement`) points to the root `span` element.

### IconProvider Props

`IconProvider` scopes an icon component registry to its React descendants.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icons` | `Readonly<Record<string, ComponentType>>` (required) | - | Component map scoped to descendants; for example, `IconCheckCircle` (or the library alias `CIconCheckCircle`) resolves `name="check-circle"`. |

### IconProvider Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | React subtree that resolves named icons from `icons`. |
