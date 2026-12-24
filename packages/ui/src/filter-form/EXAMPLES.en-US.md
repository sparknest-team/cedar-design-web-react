Collect list-page filter criteria in a form. FilterForm does **not** bundle built-in input components—pass controls directly via `fields[].component` (or use the optional `fieldMap` registry) so unused controls stay out of your bundle.

Persistence (remembering filters) is handled by application code: the component only synchronizes values via `value` and `onValueChange` without reading or writing storage.

## Basic examples

### Basic usage

Pass components directly in `fields` to configure filter items. Wide viewports automatically arrange items across multiple columns with expand/collapse support for overflow.

Actions reserve columns according to their actual width, keeping the expand/collapse control and action buttons on one line aligned with the top edge of field controls. When collapsed, actions sit at the right of the first row. When expanded, fields use the full column layout and actions sit at the right of the last row, wrapping to a new right-aligned row when space is insufficient. Resizing the container or changing button widths recalculates the reservation. Single- and two-column layouts retain a row of fields above a separate action row by default. The expand/collapse control is a keyboard-accessible native button with `aria-expanded`. The default `16px` row gap can be overridden via `gridProps.rowGap`.

<demo src="./__demos__/FilterFormBasic.en-US.tsx"></demo>

```tsx
import { Input, Select, type FilterFormField } from "@cedar-design/ui-react";

const fields: FilterFormField[] = [
  { field: "keyword", label: "Keyword", component: Input },
  {
    field: "status",
    label: "Status",
    component: Select,
    props: { options: [{ label: "Enabled", value: "enabled" }] },
  },
];
```

Field components synchronize values through `value` and `onValueChange`. Custom controls should follow the same contract (or wrap another prop protocol). Value synchronization is independent of FilterForm's debounced `onChange` callback, so values still update immediately when `autoEmitChange` is `false`.

### Above a table

The filter bar and table share the same left edge. Enter an order number or customer name to filter matching rows immediately.

<demo src="./__demos__/OrderFiltersAboveTable.en-US.tsx"></demo>

### Inside a Card

An `outline` Card supplies the border, surface, and padding around the filters. Select an order status and click Search, or click Reset to restore all orders.

<demo src="./__demos__/OrderFiltersInCard.en-US.tsx"></demo>

## Content and presentation

### Registered Fields

When reusing default component props or rendering from a backend JSON schema, register controls in `fieldMap` and reference their registry key in `fields[].component`. Registry entries accept either a component or `{ component, defaultProps }`, with field-level `props` overriding `defaultProps`. Unregistered string keys are not rendered.

<demo src="./__demos__/RegisteredFilterFields.en-US.tsx"></demo>

## Async and dynamic data

### Async Options

Pass options through `props.options` on each field and derive `fields` from state or `useMemo` so options update once requests resolve. Disabling collapse (`collapsible={false}`) works well when there are only a few filter items.

<demo src="./__demos__/AsyncFilterOptions.en-US.tsx"></demo>
