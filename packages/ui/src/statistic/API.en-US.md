## Statistic API

Import `Statistic`, `StatisticProps`, and `StatisticInstance` from `@cedar-design/ui-react/statistic`. The stylesheet is `@cedar-design/ui-react/statistic/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number \| string \| Date` | - | Statistic value, accepting a finite number, string, or `Date`. When `value` is omitted, `children` is rendered if present; otherwise `placeholder` is shown. Non-finite numbers log a warning in development. |
| `format` | `string` | `'HH:mm:ss'` | `dayjs` format string applied when `value` is a valid `Date`. |
| `placeholder` | `string` | - | Placeholder text shown when `value` is `undefined` and no `children` content is provided. |
| `precision` | `number` | `0` | Decimal precision for numeric values (integer from `0` to `100`). Formatting changes retain current animation progress. |
| `separator` | `string` | `','` | Custom thousands group separator, taking effect when `showGroupSeparator` is enabled. |
| `showGroupSeparator` | `boolean` | `false` | Whether to group integer digits with a thousands separator. |
| `tabularNums` | `boolean` | `false` | Whether to enable tabular numerals (`tabular-nums`) on the value container. |
| `valueStyle` | `CSSProperties` | - | Inline CSS styles applied to the value element. |
| `animation` | `boolean` | `false` | Whether to animate finite numeric values. |
| `animationDuration` | `number` | `2000` | Animation duration in milliseconds (non-negative finite number). |
| `valueFrom` | `number` | - | Starting value for numeric animation; defaults to `0` when omitted. |
| `start` | `boolean` | `true` | Controls animation playback. Setting `start` to `false` pauses; setting it back to `true` replays from the configured origin (`valueFrom ?? 0`). |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Heading content displayed above the statistic value. |
| `prefix` | `ReactNode` | Leading affix rendered before the value (omitted when showing `placeholder`). |
| `suffix` | `ReactNode` | Trailing affix rendered after the value (omitted when showing `placeholder`). |
| `extra` | `ReactNode` | Supplementary content rendered beside or below the value area. |
| `children` | `ReactNode` | Custom content rendered in place of the value when `value` is `undefined`. |

### Ref

`ref` (`StatisticInstance`) points to the root `HTMLDivElement` element.
