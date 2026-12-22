## API

Import `OverflowList` and the `OverflowListProps` and `OverflowListInstance` types from `@cedar-design/ui-react` or `@cedar-design/ui-react/overflow-list`. For on-demand styles, import `@cedar-design/ui-react/overflow-list/style`.

### OverflowList Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `min` | Minimum retained item count. Finite nonnegative values are floored and clamped to the total; keeping every item may exceed the available width. | `number` | `0` |
| `margin` | Logical gap between items, in pixels. Existing item margins still apply. | `number` | `8` |
| `from` | Folds from the logical start or end of the data. RTL changes the layout direction while preserving data order. | `'start' \| 'end'` | `'end'` |

- **Available width**: Constrain the list width so it can be measured. Changes to available space, item sizes, and indicator width can trigger a new measurement.
- **Hidden items**: Hidden items unmount when folded. Keep input drafts or other persistent state in a parent component when values should survive folding.
- **Server rendering**: The server renders all items, and the client folds items after measuring their actual layout.
- **Styling**: The list uses its layout props and native styles. The default overflow indicator uses `Tag` styles.

### OverflowList Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | List items. Use one measurable element root and a stable `key` for each item; `Fragment` can group multiple items. |
| `renderOverflow` | `(scope: { number: number }) => ReactNode` | Renders custom overflow indicator content. Defaults to a `Tag` showing `+number`. |

### OverflowList Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(hidden: number) => void` | Reports a changed hidden count after measurement. Both the first nonzero result and a later return to zero emit. |

### OverflowList Methods

`OverflowListProps` is the public prop type, and `ref` (`OverflowListInstance`) points to the native root `HTMLDivElement`.

## Types

```ts
import {
  OverflowList,
  type OverflowListInstance,
  type OverflowListProps,
} from '@cedar-design/ui-react'
```

```ts
export type OverflowListInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

This component declares no independent public CSS variables. Use the configuration and layout APIs documented on this page. The appearance of composed controls follows the public variables of `tag`; a shared variable can affect other controls in the same DOM subtree.

Internal custom properties and measurement values are implementation details and are not customization APIs.

<!-- component-css-variables:end -->
