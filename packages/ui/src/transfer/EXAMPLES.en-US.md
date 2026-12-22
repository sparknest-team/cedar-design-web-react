A two-column multi-select component. Checking options on the left immediately adds them to the right, and items on the right can be removed directly.

When omitted, `disabled` and `readOnly` inherit from FormItem / Form; explicit `false` overrides the corresponding state. Both block transfers, sorting, renaming, and custom header clear actions. Read-only mode still allows asynchronous options to load for display. When the target list changes from empty to populated, enabled drag sorting attaches to the list.

Items use their own checkboxes or action buttons without an extra inert row focus stop. Icon-only clear and target action menu controls are native buttons with localized names.

Within FormItem, the transfer group uses the FormItem label when no label `htmlFor` is specified; a caller-provided `aria-label` or `aria-labelledby` takes precedence. The form error describes the group instead of being repeated on every internal option. Caller-provided `role` and `aria-describedby` remain intact. For multiple fields in one FormItem, use separate FormItems or give each field an explicit name.

When a target value is absent from the current `data`, the target list still displays its `label`, falling back to its `value`. Updating `data` alone does not change the model. Disabled or required status cannot be inferred for a missing item; keep the corresponding option in `data` when those restrictions are needed.

## Basic examples

### Basic usage

Basic usage of Transfer with `data` and controlled or uncontrolled `defaultValue`.

<demo src="./__demos__/PickReports.en-US.tsx"></demo>

## Search and data structures

### Search

Enable search separately with `sourceFilterable` and `targetFilterable`, customize matching with `filter`, or enable both panels at once with `showSearch`.

Dragging a filtered target list reorders only visible positions in the complete target sequence. Hidden required items, selections absent from the current candidate list, and their custom metadata are retained.

<demo src="./__demos__/SearchTransferReports.en-US.tsx"></demo>

### Grouped

Group options with `group` and attach hints with `tip`. Enable `targetDraggable` to reorder the target list by dragging; set `targetOperation="menu"` to support renaming, freezing to either end, unfreezing, and removing, or append custom actions via `targetActions`. The default `remove` mode shows a remove icon.

<demo src="./__demos__/GroupDeliveryReports.en-US.tsx"></demo>

The target state is represented by an ordered array of objects:

```tsx
const [value, setValue] = useState([
  { value: "id", label: "ID", fixed: "left" as const },
  { value: "name", label: "Name" },
]);
```

### Tree

Customize panel rendering with `renderSource` and `renderTarget` to build a tree transfer.

<demo src="./__demos__/TreeReportSelection.en-US.tsx"></demo>

## Content customization

### Custom

Customize individual option rows with `renderItem`.

<demo src="./__demos__/RenderReportOptions.en-US.tsx"></demo>

### Custom Header

Customize panel headers with `renderSourceTitle` and `renderTargetTitle`.

<demo src="./__demos__/ReportTransferHeader.en-US.tsx"></demo>

## Large datasets

### Large Data

Enable `virtualScroll` to smoothly handle large option lists.

<demo src="./__demos__/VirtualReportTransfer.en-US.tsx"></demo>
