## Progress API

Import `Progress`, `ProgressProps`, and `ProgressInstance` from `@cedar-design/ui-react/progress`. The stylesheet is `@cedar-design/ui-react/progress/style`.

### Range and Display

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `percent` | `number \| string` | `0` | Progress percentage. Accepts a number or numeric string and normalizes it to `0`–`100`; invalid values become `0`. |
| `mode` | `'line' \| 'circle'` | `'line'` | Indicator presentation: `'line'` or `'circle'`. |
| `size` | `ProgressSize` | `-` | Size preset or CSS length (inherits from `ConfigProvider` when omitted). A custom line size sets thickness, and a custom circle size sets diameter. |
| `strokeWidth` | `number \| string` | `-` | Overrides the stroke thickness of the line track or circle ring. |
| `steps` | `number` | `0` | Number of discrete segments in determinate line mode (floored and clamped to `0`–`1000`; `0` renders a continuous bar). |
| `animation` | `boolean` | `false` | Enables animated sheen feedback on determinate line bars. |
| `indeterminate` | `boolean` | `false` | Renders an indeterminate indicator; omits `aria-valuenow` and marks `aria-busy`. |
| `status` | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` | Semantic status. A determinate value of `100` in the `'default'` status automatically uses `'success'`. |
| `rotate` | `number` | `0` | Additional starting rotation angle in degrees for circle mode. |

### Color and Accessible Name

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string \| Record<string, string>` | `-` | Foreground color; accepts a CSS color string or gradient stop map. |
| `track` | `boolean` | `true` | Whether to render the background track; when `false`, the track becomes transparent and omits the buffer layer. |
| `trackColor` | `string` | `-` | Custom background color for the track. |
| `bufferColor` | `string \| Record<string, string>` | `-` | Line buffer layer color; accepts a CSS color string or gradient stop map. |
| `showText` | `boolean` | `true` | Whether to display the progress label. |
| `textClass` | `string` | `-` | Additional CSS class name applied to the progress label element. |
| `aria-label` | `string` | `-` | Provides an accessible name directly on the `progressbar` element. |
| `aria-labelledby` | `string` | `-` | References an external element ID to give the `progressbar` an accessible name. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `text` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | Custom label content (takes precedence over `children`); a render function receives the normalized `{ percent }`. |
| `children` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | Custom label content; a render function receives the normalized `{ percent }`. |

### Ref

`ref` (`ProgressInstance`) points to the root `HTMLDivElement`.
