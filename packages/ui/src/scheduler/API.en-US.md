## Scheduler API

Import `Scheduler`, `SchedulerProps`, `SchedulerInstance`, and related types from `@cedar-design/ui-react/scheduler`, and load `@cedar-design/ui-react/scheduler/style` for component styles. The `@cedar-design/ui-react/scheduler/core` subpath exports framework-independent scheduling, business-rule, and transaction types and pure functions.

### Props

An external edit to an event makes an open draft stale. Opening the event again starts a draft from the latest event record and retires the previous editor commands. During asynchronous approval, changes to the event list or nested event data also invalidate the transaction. Guards and result callbacks receive separate snapshots, including event metadata.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `readonly SchedulerEvent[]` | `undefined` | Controlled event list; omit to use uncontrolled state |
| `defaultValue` | `readonly SchedulerEvent[]` | `[]` | Initial uncontrolled event list |
| `previewEvent` | `SchedulerEvent` | `undefined` | Display-only placeholder event preview that does not participate in data persistence or validation |
| `date` | `SchedulerDate` | `-` | Controlled anchor date (`Date \| string \| number`) using local calendar dates |
| `defaultDate` | `SchedulerDate` | `new Date()` | Initial uncontrolled anchor date |
| `mode` | `SchedulerMode` | `-` | Controlled view mode (`'day' \| 'week' \| 'month' \| 'agenda' \| 'resource-day' \| 'resource-timeline'`) |
| `defaultMode` | `SchedulerMode` | `'week'` | Initial uncontrolled view mode |
| `modes` | `readonly SchedulerMode[]` | `['day', 'week', 'month', 'agenda', 'resource-day', 'resource-timeline']` | Switchable views displayed in the toolbar |
| `scale` | `'hour' \| 'day'` | `-` | Controlled timeline scale (`'hour'` focuses on the anchor day; `'day'` displays a week) |
| `defaultScale` | `'hour' \| 'day'` | `'day'` | Initial uncontrolled timeline scale |
| `zoom` | `number` | `undefined` | Controlled timeline zoom factor, clamped to `0.5`–`4` |
| `defaultZoom` | `number` | `1` | Initial uncontrolled timeline zoom factor |
| `firstDayOfWeek` | `number` | `1` | First day of the week (`0` for Sunday, integer `0`–`6`) |
| `hiddenDays` | `readonly number[]` | `[]` | Hidden weekdays in week, month, and agenda views (`0` for Sunday; hiding all seven days is rejected) |
| `startHour` | `number` | `8` | Time-grid start hour (`0`–`23`) |
| `endHour` | `number` | `20` | Exclusive time-grid end hour (`1`–`24`) |
| `step` | `number` | `30` | Base interval in minutes (positive integer dividing `60`) |
| `slotDuration` | `number` | `undefined` | Time-grid slot duration in minutes; falls back to `step` when omitted |
| `snapDuration` | `number` | `undefined` | Pointer drag snap interval in minutes; falls back to `step` when omitted |
| `defaultDuration` | `number` | `undefined` | Default duration in minutes for newly created events; falls back to `step` when omitted |
| `initialScrollMinute` | `number` | `undefined` | Initial scroll offset in minutes (`0`–`1439`) when the time grid first mounts without overriding later user scrolling |
| `showNowIndicator` | `boolean` | `false` | Displays the current local time indicator in day, week, and resource views |
| `monthEventLimit` | `number` | `undefined` | Maximum events rendered directly per day in month view (defaults to `3` when omitted, with overflow shown in a Popover) |
| `overlapEventLimit` | `number` | `undefined` | Maximum events rendered directly per overlap group in the time grid; unrestricted when omitted |
| `eventLayout` | `'stack' \| 'columns' \| ((item: Readonly<SchedulerLayoutItem>) => SchedulerEventPosition)` | `undefined` | Overlap layout strategy in the time grid; defaults to stacking in week view and side-by-side columns in other views |
| `showDateHeader` | `boolean` | `true` | Shows the grouped date header in resource timeline view |
| `showSidebar` | `boolean` | `true` | Shows the sidebar containing resource filters and unscheduled events |
| `virtualListProps` | `SchedulerVirtualListProps` | `undefined` | Enables virtual scrolling for resource timeline rows when provided |
| `resources` | `readonly SchedulerResource[]` | `[]` | Visible resource rows/columns and local resource directory options |
| `resourceLabel` | `string` | `-` | Custom display label for the resource field (defaults to the locale's "Resources" label) |
| `requestResources` | `SchedulerRequestResources` | `-` | On-demand remote resource search and cursor pagination receiving an `AbortSignal` |
| `resolveResources` | `SchedulerResolveResources` | `-` | Resolves resource records by IDs on demand, receiving `{ signal: AbortSignal }` |
| `resourceDimensions` | `readonly SchedulerResourceDimension[]` | `[]` | Filterable resource dimension definitions |
| `resourceFilters` | `SchedulerResourceFilters` | `undefined` | Controlled resource dimension filter values |
| `defaultResourceFilters` | `SchedulerResourceFilters` | `{}` | Initial uncontrolled resource dimension filter values |
| `resourceDimension` | `string` | `undefined` | Controlled active resource axis dimension ID |
| `defaultResourceDimension` | `string` | `''` | Initial uncontrolled active resource axis dimension ID |
| `resourceGroupBy` | `(resource: SchedulerResource) => string` | `-` | Groups timeline resources by a stable key (an empty string represents ungrouped resources) |
| `resourceGroupDimensions` | `readonly string[]` | `[]` | Combined cross-grouping dimension IDs for the resource timeline (ordered, requiring at least two distinct dimensions) |
| `expandedKeys` | `readonly string[]` | `undefined` | Controlled expanded group keys in the resource timeline |
| `defaultExpandedKeys` | `readonly string[]` | `undefined` | Initial uncontrolled expanded group keys (all groups are expanded by default when omitted) |
| `showResourceLoad` | `boolean` | `false` | Displays peak resource load across the visible date range in the resource timeline |
| `showAssignmentDetails` | `boolean` | `false` | Displays per-resource capacity units and role fields in the editor |
| `editable` | `boolean` | `true` | Enables the built-in editor drawer; when `false`, `onEditorRequest` handles creation and editing |
| `dragToCreate` | `boolean` | `false` | Allows dragging across empty cells to create events in day, week, and resource views |
| `readOnly` | `boolean` | `false` | Allows viewing and navigation while preventing event modifications |
| `disabled` | `boolean` | `false` | Disables component interactions |
| `selectable` | `boolean` | `false` | Enables multi-event selection |
| `selectedKeys` | `readonly string[]` | `undefined` | Controlled selected event IDs |
| `defaultSelectedKeys` | `readonly string[]` | `[]` | Initial uncontrolled selected event IDs |
| `history` | `boolean` | `false` | Enables undo/redo history tracking |
| `historyLimit` | `number` | `20` | Maximum number of history entries retained |
| `allowOverlap` | `boolean` | `true` | Whether multiple events may overlap on the same resource |
| `dependencies` | `readonly SchedulerDependency[]` | `[]` | Event dependency links checked for temporal ordering and cycles on save |
| `workingHours` | `readonly SchedulerWorkingHours[]` | `undefined` | Weekly local working hours; unrestricted when omitted, and an empty array disallows timed events |
| `dateWorkingHours` | `readonly SchedulerDateWorkingHours[]` | `[]` | Per-date overrides for weekly working hours; an empty `intervals` array closes that day |
| `disabledRanges` | `readonly SchedulerDisabledRange[]` | `[]` | Half-open unavailable time ranges, optionally scoped to specific resources |
| `rulePolicy` | `SchedulerRulePolicy` | `{}` | Policy for `capacity`, `unavailable`, and `conflict` rules (`'block'` by default, `'allow'` to ignore, `'warn'` to warn and permit) |
| `beforeChange` | `SchedulerBeforeChange \| readonly SchedulerBeforeChange[]` | `undefined` | Validation guard for individual changes; returning `false` cancels and throwing triggers `onChangeError` |
| `beforeTransaction` | `SchedulerBeforeTransaction \| readonly SchedulerBeforeTransaction[]` | `undefined` | Unified transaction guard replacing `beforeChange` and invoked once per batch operation |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderEvent` | `(event: SchedulerEvent) => ReactNode` | Customizes event card content |
| `renderEditor` | `(controls: SchedulerEditorControls) => ReactNode` | Customizes the event editor content |
| `renderToolbar` | `(controls: SchedulerToolbarControls) => ReactNode` | Replaces the toolbar content |
| `renderToolbarExtra` | `(context: Pick<SchedulerToolbarControls, 'date' \| 'mode'>) => ReactNode` | Renders extra content inside the default toolbar |
| `renderSidebar` | `(controls: SchedulerTemplateControls & { unscheduled: readonly SchedulerEvent[] }) => ReactNode` | Replaces the sidebar content |
| `renderSidebarExtra` | `(controls: SchedulerTemplateControls) => ReactNode` | Renders extra content inside the default sidebar |
| `renderResourceHeader` | `(context: { date: Date; resource?: SchedulerResource; resources?: readonly SchedulerResource[] }) => ReactNode` | Customizes resource row or column headers |
| `renderColumnBackground` | `(context: { date: Date; resource?: SchedulerResource }) => ReactNode` | Customizes time-column background content |
| `renderEmpty` | `() => ReactNode` | Customizes empty view content |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: SchedulerEvent[]) => void` | Emitted with a snapshot of the resulting event list when events update |
| `onChange` | `(value: SchedulerEvent[], context: SchedulerChangeContext) => void` | Emitted after an individual change commits with the resulting snapshot and change context |
| `onChangeError` | `(error: unknown, change: SchedulerChange) => void` | Emitted when an individual change fails validation or throws |
| `onTransaction` | `(events: SchedulerEvent[], context: SchedulerTransactionContext) => void` | Emitted after a transaction commits with the resulting snapshot and transaction context |
| `onTransactionError` | `(error: unknown, context: SchedulerTransactionContext) => void` | Emitted when a transaction fails validation or throws |
| `onRuleWarning` | `(warnings: SchedulerError[]) => void` | Emitted when rules configured with `'warn'` in `rulePolicy` are triggered |
| `onResourceError` | `(error: unknown, context: SchedulerResourceErrorContext) => void` | Emitted when `requestResources` or `resolveResources` fails |
| `onDateChange` | `(date: Date) => void` | Emitted when the anchor date changes |
| `onModeChange` | `(mode: SchedulerMode) => void` | Emitted when the view mode changes |
| `onScaleChange` | `(scale: SchedulerScale) => void` | Emitted when the timeline scale changes |
| `onZoomChange` | `(zoom: number) => void` | Emitted when the timeline zoom factor changes |
| `onRangeChange` | `(range: SchedulerRange) => void` | Emitted when the visible date range changes |
| `onResourceFiltersChange` | `(filters: SchedulerResourceFilters) => void` | Emitted when resource dimension filters change |
| `onResourceDimensionChange` | `(dimension: string) => void` | Emitted when the active resource axis dimension changes |
| `onExpandedKeysChange` | `(keys: string[]) => void` | Emitted when expanded timeline resource groups change |
| `onSelectedKeysChange` | `(keys: string[]) => void` | Emitted when selected event keys change |
| `onEventClick` | `(event: SchedulerEvent) => void` | Emitted when an event is clicked |
| `onCellClick` | `(cell: { date: Date; resourceId?: string; resourceIds?: string[] }) => void` | Emitted when a date or time cell is clicked |
| `onEditorRequest` | `(request: SchedulerEditorRequest) => void` | Emitted when event creation or editing is requested |

### Instance Methods

`ref` (`SchedulerInstance`) exposes the following imperative methods and read-only flags:

| Method | Signature | Description |
| --- | --- | --- |
| `change` | `(change: SchedulerChange) => Promise<boolean>` | Submits a single event change and resolves whether it was accepted |
| `transaction` | `(changes: readonly SchedulerChange[]) => Promise<boolean>` | Atomically submits a batch of event changes and resolves whether it was accepted |
| `goToDate` | `(date: Date) => void` | Navigates to the specified anchor date |
| `duplicateEvent` | `(id: string) => boolean` | Duplicates the event with the given ID and returns whether duplication started |
| `undo` | `() => Promise<boolean>` | Undoes the most recent history entry (when `history` is enabled) |
| `redo` | `() => Promise<boolean>` | Redoes the next history entry (when `history` is enabled) |
| `canUndo` | `readonly boolean` | Whether an undoable history entry is available |
| `canRedo` | `readonly boolean` | Whether a redoable history entry is available |
