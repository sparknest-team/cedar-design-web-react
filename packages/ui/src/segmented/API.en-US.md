## Segmented API

Import `Segmented` and public types `SegmentedProps`, `SegmentedOption`, `SegmentedValue`, and `SegmentedInstance` from `@cedar-design/ui-react` or `@cedar-design/ui-react/segmented`. For on-demand styles, import `@cedar-design/ui-react/segmented/style`.

### Segmented Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `SegmentedValue` (`string \| number`) | - | Controlled selection as a string or number. |
| `defaultValue` | `SegmentedValue` (`string \| number`) | - | Initial uncontrolled selection. |
| `options` | `ReadonlyArray<SegmentedValue \| SegmentedOption>` | `[]` | Readonly array of primitive values or option objects. Duplicates with the same typed value keep the first option; a number and a string remain distinct options. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Control size. Falls back to form size, `ConfigProvider` size, and then `'md'`. |
| `disabled` | `boolean` | - | Disables the whole group. Inherits the form setting when omitted. |
| `readOnly` | `boolean` | - | Keeps the group focusable while preventing selection changes. Inherits the form setting when omitted. |
| `block` | `boolean` | `false` | Whether to fill the available width. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Sets the layout axis to horizontal or vertical. |
| `name` | `string` | - | Native radio group name. When omitted, each group gets an SSR-stable name. `FormData` reads the selected radio value as a string. |

### Segmented Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderLabel` | `(scope: { data: SegmentedOption }) => ReactNode` | Custom option label renderer that takes precedence over the option's `label` field. Provide an accessible name for icon-only content. |

### Segmented Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: SegmentedValue) => void` | Reports the native radio selection proposal using the original model type (`string` or `number`). |
| `onChange` | `(value: SegmentedValue, event: Event) => void` | Runs after the value proposal (`onValueChange`) and also receives the native `Event`. A controlled owner can keep the previous value. |

### Segmented Ref

`ref` (`SegmentedInstance`) points to the native `radiogroup` `HTMLDivElement` element.

### SegmentedOption Props

`SegmentedOption` also accepts arbitrary custom metadata fields (`[key: PropertyKey]: unknown`), which remain available to the label renderer.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `SegmentedValue` (`string \| number`) | - | String or number used for selection matching and change notifications. |
| `label` | `ReactNode \| (() => ReactNode)` | - | Optional React content or function returning it. Defaults to `String(value)`. |
| `disabled` | `boolean` | `false` | Disables this individual option. Custom metadata on the option object remains available to `renderLabel`. |

### CSS Variables

For size-specific tokens, replace the size suffix with `xs`, `sm`, `md`, `lg`, or `xl` (for example `--c-segmented-height-md`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `--c-segmented-bg` | `string` | - | Group background color. |
| `--c-segmented-padding` | `string` | - | Group inner padding. |
| `--c-segmented-border-radius` | `string` | - | Group corner radius. |
| `--c-segmented-item-border-radius` | `string` | - | Individual option corner radius. |
| `--c-segmented-label-gap` | `string` | - | Gap between option label contents. |
| `--c-segmented-item-color` | `string` | - | Option text color in the default state. |
| `--c-segmented-item-color-hover` | `string` | - | Option text color on hover. |
| `--c-segmented-item-color-selected` | `string` | - | Option text color when selected. |
| `--c-segmented-item-disabled-color` | `string` | - | Option text color when disabled. |
| `--c-segmented-item-bg-hover` | `string` | - | Option background color on hover. |
| `--c-segmented-item-bg-selected` | `string` | - | Selected option background color. |
| `--c-segmented-item-font-weight-selected` | `string` | - | Selected option font weight. |
| `--c-segmented-shadow-selected` | `string` | - | Selected option box shadow. |
| `--c-segmented-font-size-xs` | `string` | - | Font size token for `xs` (`sm`, `md`, `lg`, and `xl` variants are also available). |
| `--c-segmented-height-xs` | `string` | - | Height token for `xs` (`sm`, `md`, `lg`, and `xl` variants are also available). |
| `--c-segmented-item-padding-xs` | `string` | - | Option padding token for `xs` (`sm`, `md`, `lg`, and `xl` variants are also available). |
