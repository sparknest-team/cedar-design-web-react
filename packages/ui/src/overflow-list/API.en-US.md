## API

Import `OverflowList` and the `OverflowListProps` and `OverflowListInstance` types from `@cedar-design/ui-react` or `@cedar-design/ui-react/overflow-list`. For on-demand styles, import `@cedar-design/ui-react/overflow-list/style`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `number` | `0` | Minimum retained item count. Finite nonnegative values are floored and clamped to the total; keeping every item may exceed the available width. |
| `margin` | `number` | `8` | Logical gap between items, in pixels. Existing item margins still apply. |
| `from` | `'start' \| 'end'` | `'end'` | Folds from the logical start or end of the data. RTL changes the layout direction while preserving data order. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | List items. Use one measurable element root and a stable `key` for each item; `Fragment` can group multiple items. |
| `renderOverflow` | `(scope: { number: number }) => ReactNode` | Renders custom overflow indicator content. Defaults to a `Tag` showing `+number`. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(hidden: number) => void` | Reports a changed hidden count after measurement. Both the first nonzero result and a later return to zero emit. |

### Ref

`OverflowListProps` is the public prop type, and `ref` (`OverflowListInstance`) points to the native root `HTMLDivElement`.

### Measurement and Item State

- **Available width**: Constrain the list width so it can be measured. Changes to available space, item sizes, and indicator width can trigger a new measurement.
- **Hidden items**: Hidden items unmount when folded. Keep input drafts or other persistent state in a parent component when values should survive folding.
- **Server rendering**: The server renders all items, and the client folds items after measuring their actual layout.
- **Styling**: The list uses its layout props and native styles. The default overflow indicator uses `Tag` styles.
