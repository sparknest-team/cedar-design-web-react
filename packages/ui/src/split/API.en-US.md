## Split API

Import `Split` along with `SplitProps`, `SplitInstance`, and `splitProps` from `@cedar-design/ui-react/split`, and load `@cedar-design/ui-react/split/style` for component styles.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `component` | `string` | `'div'` | HTML tag name rendered for the root container. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Split axis. `'horizontal'` places panes side by side; `'vertical'` places the first pane above the second. |
| `size` | `number \| string` | - | Controlled size of the first pane, accepting a ratio (`0` to `1`), percentage string, or pixel string (such as `'240px'`). Ratio and percentage inputs emit a ratio number; pixel inputs emit a pixel string. |
| `defaultSize` | `number \| string` | `0.5` | Initial uncontrolled size of the first pane. Defaults to a `0.5` ratio. |
| `min` | `number \| string` | - | Minimum size constraint for the first pane. Bounds may mix ratios and pixels and are recalculated when the container changes. |
| `max` | `number \| string` | - | Maximum size constraint for the first pane. Bounds may mix ratios and pixels and are recalculated when the container changes. |
| `disabled` | `boolean` | `false` | Disables pointer and keyboard resizing (omitting the separator element when disabled). |
| `ariaLabel` | `string` | - | Accessible name for the separator (`role="separator"`), falling back to the localized default label when omitted. Arrow keys change size by `10px`, or `50px` with `Shift`; `Home` and `End` move to the bounds. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `first` | `ReactNode` | React content for the first pane. |
| `second` | `ReactNode` | React content for the second pane. |
| `resizeTrigger` | `ReactNode` | Custom content replacing the entire resize handle. |
| `resizeTriggerIcon` | `ReactNode` | Custom icon inside the default resize handle wrapper. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onSizeChange` | `(size: number \| string) => void` | Fired when the first pane size changes. Receives a pixel string for pixel inputs or a numeric ratio for ratio and percentage inputs. |
| `onMoveStart` | `(event: MouseEvent) => void` | Fired when dragging begins on the separator. |
| `onMoving` | `(event: MouseEvent) => void` | Fired continuously while dragging the separator. |
| `onMoveEnd` | `(event: MouseEvent) => void` | Fired when dragging ends. |

### Ref

`ref` (`SplitInstance`) points to the root `HTMLElement` rendered by `component`.
