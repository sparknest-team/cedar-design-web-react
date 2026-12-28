## API

Import `Scheduler`, `SchedulerProps`, `SchedulerInstance`, and related types from `@cedar-design/ui-react/scheduler`, and load `@cedar-design/ui-react/scheduler/style` for component styles. The `@cedar-design/ui-react/scheduler/core` subpath exports framework-independent scheduling, business-rule, and transaction types and pure functions.

### Scheduler Props

An external edit to an event makes an open draft stale. Opening the event again starts a draft from the latest event record and retires the previous editor commands. During asynchronous approval, changes to the event list or nested event data also invalidate the transaction. Guards and result callbacks receive separate snapshots, including event metadata.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled event list; omit to use uncontrolled state | `readonly SchedulerEvent[]` | `undefined` |
| `defaultValue` | Initial uncontrolled event list | `readonly SchedulerEvent[]` | `[]` |
| `previewEvent` | Display-only placeholder event preview that does not participate in data persistence or validation | `SchedulerEvent` | `undefined` |
| `date` | Controlled anchor date (`Date \| string \| number`) using local calendar dates | `SchedulerDate` | `-` |
| `defaultDate` | Initial uncontrolled anchor date | `SchedulerDate` | `new Date()` |
| `mode` | Controlled view mode (`'day' \| 'week' \| 'month' \| 'agenda' \| 'resource-day' \| 'resource-timeline'`) | `SchedulerMode` | `-` |
| `defaultMode` | Initial uncontrolled view mode | `SchedulerMode` | `'week'` |
| `modes` | Switchable views displayed in the toolbar | `readonly SchedulerMode[]` | `['day', 'week', 'month', 'agenda', 'resource-day', 'resource-timeline']` |
| `scale` | Controlled timeline scale (`'hour'` focuses on the anchor day; `'day'` displays a week) | `'hour' \| 'day'` | `-` |
| `defaultScale` | Initial uncontrolled timeline scale | `'hour' \| 'day'` | `'day'` |
| `zoom` | Controlled timeline zoom factor, clamped to `0.5`–`4` | `number` | `undefined` |
| `defaultZoom` | Initial uncontrolled timeline zoom factor | `number` | `1` |
| `firstDayOfWeek` | First day of the week (`0` for Sunday, integer `0`–`6`) | `number` | `1` |
| `hiddenDays` | Hidden weekdays in week, month, and agenda views (`0` for Sunday; hiding all seven days is rejected) | `readonly number[]` | `[]` |
| `startHour` | Time-grid start hour (`0`–`23`) | `number` | `8` |
| `endHour` | Exclusive time-grid end hour (`1`–`24`) | `number` | `20` |
| `step` | Base interval in minutes (positive integer dividing `60`) | `number` | `30` |
| `slotDuration` | Time-grid slot duration in minutes; falls back to `step` when omitted | `number` | `undefined` |
| `snapDuration` | Pointer drag snap interval in minutes; falls back to `step` when omitted | `number` | `undefined` |
| `defaultDuration` | Default duration in minutes for newly created events; falls back to `step` when omitted | `number` | `undefined` |
| `initialScrollMinute` | Initial scroll offset in minutes (`0`–`1439`) when the time grid first mounts without overriding later user scrolling | `number` | `undefined` |
| `showNowIndicator` | Displays the current local time indicator in day, week, and resource views | `boolean` | `false` |
| `monthEventLimit` | Maximum events rendered directly per day in month view (defaults to `3` when omitted, with overflow shown in a Popover) | `number` | `undefined` |
| `overlapEventLimit` | Maximum events rendered directly per overlap group in the time grid; unrestricted when omitted | `number` | `undefined` |
| `eventLayout` | Overlap layout strategy in the time grid; defaults to stacking in week view and side-by-side columns in other views | `'stack' \| 'columns' \| ((item: Readonly<SchedulerLayoutItem>) => SchedulerEventPosition)` | `undefined` |
| `showDateHeader` | Shows the grouped date header in resource timeline view | `boolean` | `true` |
| `showSidebar` | Shows the sidebar containing resource filters and unscheduled events | `boolean` | `true` |
| `virtualListProps` | Enables virtual scrolling for resource timeline rows when provided | `SchedulerVirtualListProps` | `undefined` |
| `resources` | Visible resource rows/columns and local resource directory options | `readonly SchedulerResource[]` | `[]` |
| `resourceLabel` | Custom display label for the resource field (defaults to the locale's "Resources" label) | `string` | `-` |
| `requestResources` | On-demand remote resource search and cursor pagination receiving an `AbortSignal` | `SchedulerRequestResources` | `-` |
| `resolveResources` | Resolves resource records by IDs on demand, receiving `{ signal: AbortSignal }` | `SchedulerResolveResources` | `-` |
| `resourceDimensions` | Filterable resource dimension definitions | `readonly SchedulerResourceDimension[]` | `[]` |
| `resourceFilters` | Controlled resource dimension filter values | `SchedulerResourceFilters` | `undefined` |
| `defaultResourceFilters` | Initial uncontrolled resource dimension filter values | `SchedulerResourceFilters` | `{}` |
| `resourceDimension` | Controlled active resource axis dimension ID | `string` | `undefined` |
| `defaultResourceDimension` | Initial uncontrolled active resource axis dimension ID | `string` | `''` |
| `resourceGroupBy` | Groups timeline resources by a stable key (an empty string represents ungrouped resources) | `(resource: SchedulerResource) => string` | `-` |
| `resourceGroupDimensions` | Combined cross-grouping dimension IDs for the resource timeline (ordered, requiring at least two distinct dimensions) | `readonly string[]` | `[]` |
| `expandedKeys` | Controlled expanded group keys in the resource timeline | `readonly string[]` | `undefined` |
| `defaultExpandedKeys` | Initial uncontrolled expanded group keys (all groups are expanded by default when omitted) | `readonly string[]` | `undefined` |
| `showResourceLoad` | Displays peak resource load across the visible date range in the resource timeline | `boolean` | `false` |
| `showAssignmentDetails` | Displays per-resource capacity units and role fields in the editor | `boolean` | `false` |
| `editable` | Enables the built-in editor drawer; when `false`, `onEditorRequest` handles creation and editing | `boolean` | `true` |
| `dragToCreate` | Allows dragging across empty cells to create events in day, week, and resource views | `boolean` | `false` |
| `readOnly` | Allows viewing and navigation while preventing event modifications | `boolean` | `false` |
| `disabled` | Disables component interactions | `boolean` | `false` |
| `selectable` | Enables multi-event selection | `boolean` | `false` |
| `selectedKeys` | Controlled selected event IDs | `readonly string[]` | `undefined` |
| `defaultSelectedKeys` | Initial uncontrolled selected event IDs | `readonly string[]` | `[]` |
| `history` | Enables undo/redo history tracking | `boolean` | `false` |
| `historyLimit` | Maximum number of history entries retained | `number` | `20` |
| `allowOverlap` | Whether multiple events may overlap on the same resource | `boolean` | `true` |
| `dependencies` | Event dependency links checked for temporal ordering and cycles on save | `readonly SchedulerDependency[]` | `[]` |
| `workingHours` | Weekly local working hours; unrestricted when omitted, and an empty array disallows timed events | `readonly SchedulerWorkingHours[]` | `undefined` |
| `dateWorkingHours` | Per-date overrides for weekly working hours; an empty `intervals` array closes that day | `readonly SchedulerDateWorkingHours[]` | `[]` |
| `disabledRanges` | Half-open unavailable time ranges, optionally scoped to specific resources | `readonly SchedulerDisabledRange[]` | `[]` |
| `rulePolicy` | Policy for `capacity`, `unavailable`, and `conflict` rules (`'block'` by default, `'allow'` to ignore, `'warn'` to warn and permit) | `SchedulerRulePolicy` | `{}` |
| `beforeChange` | Validation guard for individual changes; returning `false` cancels and throwing triggers `onChangeError` | `SchedulerBeforeChange \| readonly SchedulerBeforeChange[]` | `undefined` |
| `beforeTransaction` | Unified transaction guard replacing `beforeChange` and invoked once per batch operation | `SchedulerBeforeTransaction \| readonly SchedulerBeforeTransaction[]` | `undefined` |

### Scheduler Slots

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

### Scheduler Events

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

### Scheduler Methods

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

## Types

```ts
import {
  SchedulerError,
  schedulerDate,
  schedulerDay,
  addSchedulerDays,
  schedulerDateKey,
  getSchedulerRange,
  getSchedulerDays,
  navigateSchedulerDate,
  cloneSchedulerEvent,
  validateSchedulerEvent,
  isSchedulerEventInRange,
  getSchedulerConflicts,
  applySchedulerChange,
  moveSchedulerEvent,
  layoutSchedulerEvents,
  layoutSchedulerTimeline,
  createSchedulerTimeAxis,
  groupSchedulerResources,
  getSchedulerAvailabilityIssues,
  applySchedulerTransaction,
  diffSchedulerEvents,
  expandSchedulerRecurrences,
  setSchedulerRecurrenceException,
  splitSchedulerRecurrence,
  getSchedulerResourceLoad,
  getSchedulerCapacityIssues,
  getSchedulerResourceSummary,
  duplicateSchedulerEvent,
  getSchedulerNowPosition,
  filterSchedulerEventsByResources,
  setSchedulerResourceDimension,
  createSchedulerResourceRows,
  moveSchedulerResourceRow,
  getSchedulerCellDate,
  getSchedulerSelectionRange,
  getSchedulerDependencyIssues,
  isSchedulerWorkingDate,
  getSchedulerCalendarDisabledRanges,
  getSchedulerVisibleDays,
  useSchedulerDataSource,
  Scheduler,
  type SchedulerAssignmentDetails,
  type SchedulerAvailabilityIssue,
  type SchedulerAvailabilityOptions,
  type SchedulerBeforeChange,
  type SchedulerBeforeTransaction,
  type SchedulerBusinessCalendar,
  type SchedulerCalendarOverride,
  type SchedulerCapacityIssue,
  type SchedulerCell,
  type SchedulerChange,
  type SchedulerChangeContext,
  type SchedulerChangeType,
  type SchedulerConflict,
  type SchedulerDataSource,
  type SchedulerDataSourceOptions,
  type SchedulerDate,
  type SchedulerDateWorkingHours,
  type SchedulerDependency,
  type SchedulerDependencyIssue,
  type SchedulerDisabledRange,
  type SchedulerEditorAction,
  type SchedulerEditorControls,
  type SchedulerEditorRequest,
  type SchedulerEditorSlotProps,
  type SchedulerEmits,
  type SchedulerErrorCode,
  type SchedulerEvent,
  type SchedulerEventBackgroundPattern,
  type SchedulerEventLayout,
  type SchedulerEventPosition,
  type SchedulerEventQuery,
  type SchedulerEventTemplate,
  type SchedulerInstance,
  type SchedulerLayoutItem,
  type SchedulerMode,
  type SchedulerOccurrence,
  type SchedulerProps,
  type SchedulerRange,
  type SchedulerRecurrenceException,
  type SchedulerRecurrenceOptions,
  type SchedulerRecurrenceRule,
  type SchedulerRecurrenceSplitOptions,
  type SchedulerRecurrenceSplitResult,
  type SchedulerRecurringEvent,
  type SchedulerRequestEvents,
  type SchedulerRequestResources,
  type SchedulerResolveResources,
  type SchedulerResource,
  type SchedulerResourceDimension,
  type SchedulerResourceErrorContext,
  type SchedulerResourceFilters,
  type SchedulerResourceLoad,
  type SchedulerResourcePage,
  type SchedulerResourceQuery,
  type SchedulerResourceRow,
  type SchedulerResourceSummary,
  type SchedulerRulePolicy,
  type SchedulerScale,
  type SchedulerTemplateControls,
  type SchedulerToolbarControls,
  type SchedulerTransactionAction,
  type SchedulerTransactionContext,
  type SchedulerVirtualListProps,
  type SchedulerWorkingHours,
} from '@cedar-design/ui-react'
```

```ts
export type SchedulerResourceFilters = Record<string, string[]>
export type SchedulerScale = "hour" | "day"
export type SchedulerTransactionAction = "change" | "undo" | "redo"
export type SchedulerDate = Date | string | number
export type SchedulerMode = (typeof schedulerModes)[number]
export type SchedulerEventBackgroundPattern = "solid" | "diagonal-stripes" | "dots" | "crosshatch"
export type SchedulerChangeType = "create" | "update" | "remove" | "move" | "resize"
export type SchedulerErrorCode = | "dependency" | "invalid-event" | "duplicate-id" | "missing-event" | "readonly" | "transaction-hook-required" | "unavailable" | "capacity" | "conflict" | "stale" | "rejected"
export type SchedulerEventLayout = | "stack" | "columns" | ((item: Readonly<SchedulerLayoutItem>) => SchedulerEventPosition)
export type SchedulerRequestResources = (query: SchedulerResourceQuery) => SchedulerResourcePage | Promise<SchedulerResourcePage>
export type SchedulerResolveResources = (ids: string[], context: { signal: AbortSignal }) => SchedulerResource[] | Promise<SchedulerResource[]>
export type SchedulerResourceErrorContext = { type: "resolve"
export type SchedulerBeforeChange = (context: SchedulerChangeContext) => boolean | void | Promise<boolean | void>
export type SchedulerBeforeTransaction = (context: SchedulerTransactionContext) => boolean | void | Promise<boolean | void>
export type SchedulerEditorAction = SchedulerEditorRequest["action"]
export type SchedulerEditorSlotProps = SchedulerEditorControls
export type SchedulerRequestEvents = (query:SchedulerEventQuery)=>SchedulerEvent[]|Promise<SchedulerEvent[]>
```

Every event `id` must be unique. Omitting both `start` and `end` denotes an unscheduled event; otherwise `end` must be later than `start`, except for timed milestones where `start` equals `end`. All intervals are half-open `[start, end)`, so back-to-back events do not conflict. `allDay: true` events use `YYYY-MM-DD` date strings with an exclusive `end` date (for example, `'2026-09-09'` to `'2026-09-10'` for a single-day item).

Views render in the runtime's local time zone, and timed events should pass ISO timestamp strings or `Date` instances; arbitrary IANA display time zones are not promised. Cross-zone RRULE, ICS import/export, and version synchronization helpers live under `@cedar-design/ui-react/scheduler/adapters`, while real external calendar account connections remain an application responsibility. Configure virtualized resource rows via `virtualListProps`. Pointer dragging supports moving and resizing events (`Escape` cancels); keyboard and touch users can also reschedule and reassign resources through the editor. Resource options marked `disabled: true` prevent new assignments and drops while allowing existing associations to stay or be removed.

`beforeTransaction` takes precedence over `beforeChange` for both single-event and batch transactions; when only `beforeChange` is supplied, batch transactions reject with `'transaction-hook-required'` to prevent partial persistence. Guard arrays run sequentially—returning `false` cancels and `void` or `true` allows. Data and rules are re-validated after async guards settle so stale proposals never commit. The first parameter of `onChangeError` and `onTransactionError` preserves the raw `error` (`unknown`), whereas the built-in editor displays a normalized `SchedulerError`. In controlled mode, `history` records only updates accepted by the parent, and `Promise` values returned by ordinary notification callbacks do not participate in transactions.

`useSchedulerDataSource` is exported from the package root and `@cedar-design/ui-react/scheduler`. It accepts `{ requestEvents, range, resourceIds, enabled, cacheTime, maxCacheEntries }` and returns `{ events, loading, error, loadedRange, refresh, cancel, invalidate, setEvents }`. It operates as an independent data-source hook (`loading` is returned state rather than a `Scheduler` prop), passing `AbortSignal` to `requestEvents` and discarding stale responses automatically.

## Independent core

Use the React- and DOM-independent scheduling utilities from `@cedar-design/ui-react/scheduler/core`:

```ts
import {
  applySchedulerChange,
  getSchedulerConflicts,
  layoutSchedulerEvents,
} from '@cedar-design/ui-react/scheduler/core'
```

Additional date, recurrence-expansion, resource-load, and timeline-layout helpers are exported from the same subpath. The core performs pure calculations and immutable transformations; it does not handle networking, authorization, or database transactions.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                     | Default / condition                                                                                     | Affected styles                                                                                        |
| -------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `--c-scheduler-axis-cell-width`              | `96px`                                                                                                  | `min-width`                                                                                            |
| `--c-scheduler-background-color`             | `var(--c-sys-color-surface-default)`                                                                                   | `background`                                                                                           |
| `--c-scheduler-border-color`                 | `var(--c-sys-color-border-default)`                                                                                 | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-top`                    |
| `--c-scheduler-border-width`                 | `1px`                                                                                                   | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-top`, `height`, `width` |
| `--c-scheduler-color`                        | `var(--c-sys-color-content-primary)`                                                                                 | `color`                                                                                                |
| `--c-scheduler-column-min-width`             | `120px`                                                                                                 | `grid-template-columns`, `min-width`                                                                   |
| `--c-scheduler-dependency-width`             | `2px`                                                                                                   | `stroke-width`                                                                                         |
| `--c-scheduler-dragging-opacity`             | `0.3`                                                                                                   | `opacity`                                                                                              |
| `--c-scheduler-editor-width`                 | `440px`                                                                                                 | Component styling                                                                                      |
| `--c-scheduler-event-accent-color`           | `var(--c-scheduler-event-color)`                                                                        | `border-inline-start`                                                                                  |
| `--c-scheduler-event-accent-width`           | `3px`                                                                                                   | `border-inline-start`                                                                                  |
| `--c-scheduler-event-background-color`       | `var(--c-sys-color-state-selected)`                                                                     | `background`, `background-color`, `background-image`                                                   |
| `--c-scheduler-event-background-image`       | `linear-gradient(var(--c-scheduler-event-background-color), var(--c-scheduler-event-background-color))` | `background-image`                                                                                     |
| `--c-scheduler-event-color`                  | `var(--c-primary-6)`                                                                                    | `background-image`, `border-inline-start`, `color`                                                     |
| `--c-scheduler-event-font-size`              | `12px`                                                                                                  | `font-size`                                                                                            |
| `--c-scheduler-event-gap`                    | `2px`                                                                                                   | `gap`, `height`, `margin-bottom`, `padding`, `top`                                                     |
| `--c-scheduler-event-min-height`             | `20px`                                                                                                  | `min-height`, `min-width`                                                                              |
| `--c-scheduler-event-padding`                | `4px`                                                                                                   | `padding`                                                                                              |
| `--c-scheduler-event-border-radius`          | `4px`                                                                                                   | `border-radius`                                                                                        |
| `--c-scheduler-color-focus`                  | `var(--c-sys-color-action-primary)`                                                                     | `outline`                                                                                              |
| `--c-scheduler-focus-width`                  | `2px`                                                                                                   | `outline`, `outline-offset`                                                                            |
| `--c-scheduler-font-size`                    | `14px`                                                                                                  | `font-size`                                                                                            |
| `--c-scheduler-gap`                          | `12px`                                                                                                  | `gap`, `margin-bottom`, `padding`                                                                      |
| `--c-scheduler-ghost-opacity`                | `0.96`                                                                                                  | `opacity`                                                                                              |
| `--c-scheduler-ghost-padding`                | `8px 12px`                                                                                              | `padding`                                                                                              |
| `--c-scheduler-ghost-z-index`                | `2000`                                                                                                  | `z-index`                                                                                              |
| `--c-scheduler-gutter-width`                 | `64px`                                                                                                  | `grid-template-columns`, `min-width`                                                                   |
| `--c-scheduler-header-z-index`               | `4`                                                                                                     | `z-index`                                                                                              |
| `--c-scheduler-heading-height`               | `44px`                                                                                                  | `min-height`                                                                                           |
| `--c-scheduler-lane-height`                  | `38px`                                                                                                  | `height`, `top`                                                                                        |
| `--c-scheduler-line-height`                  | `1.5`                                                                                                   | `line-height`                                                                                          |
| `--c-scheduler-max-height`                   | `720px`                                                                                                 | `max-height`                                                                                           |
| `--c-scheduler-min-height`                   | `560px`                                                                                                 | `min-height`                                                                                           |
| `--c-scheduler-mode-width`                   | `150px`                                                                                                 | `width`                                                                                                |
| `--c-scheduler-month-cell-height`            | `124px`                                                                                                 | `height`, `min-height`                                                                                 |
| `--c-scheduler-muted-color`                  | `var(--c-sys-color-content-tertiary)`                                                                                 | `color`                                                                                                |
| `--c-scheduler-now-color`                    | `var(--c-sys-color-content-danger)`                                                                     | `border-top`, `color`                                                                                  |
| `--c-scheduler-now-width`                    | `2px`                                                                                                   | `border-top`                                                                                           |
| `--c-scheduler-now-z-index`                  | `3`                                                                                                     | `z-index`                                                                                              |
| `--c-scheduler-padding`                      | `16px`                                                                                                  | `margin-bottom`, `padding`                                                                             |
| `--c-scheduler-preview-duration`             | `0ms`                                                                                                   | `transition`                                                                                           |
| `--c-scheduler-preview-opacity`              | `0.65`                                                                                                  | `opacity`                                                                                              |
| `--c-scheduler-preview-shadow`               | `0 4px 16px rgba(0, 0, 0, 0.15)`                                                                        | `box-shadow`                                                                                           |
| `--c-scheduler-preview-z-index`              | `3`                                                                                                     | `z-index`                                                                                              |
| `--c-scheduler-border-radius`                | `8px`                                                                                                   | `border-radius`                                                                                        |
| `--c-scheduler-resize-height`                | `6px`                                                                                                   | `height`, `width`                                                                                      |
| `--c-scheduler-resource-width`               | `150px`                                                                                                 | `grid-template-columns`, `min-width`, `width`                                                          |
| `--c-scheduler-resource-z-index`             | `2`                                                                                                     | `z-index`                                                                                              |
| `--c-scheduler-background-color-selected`    | `var(--c-sys-color-state-selected)`                                                                     | `background`                                                                                           |
| `--c-scheduler-sidebar-width`                | `220px`                                                                                                 | `width`                                                                                                |
| `--c-scheduler-slot-height`                  | `36px`                                                                                                  | `height`                                                                                               |
| `--c-scheduler-stack-focus-step`             | `1`                                                                                                     | `z-index`                                                                                              |
| `--c-scheduler-subtle-background-color`      | `var(--c-sys-color-surface-muted)`                                                                                 | `background`                                                                                           |
| `--c-scheduler-timeline-min-width`           | `1000px`                                                                                                | `min-width`                                                                                            |
| `--c-scheduler-today-background-color`       | `var(--c-sys-color-state-selected)`                                                                     | `background`                                                                                           |
| `--c-scheduler-today-color`                  | `var(--c-sys-color-content-brand)`                                                                      | `color`                                                                                                |
| `--c-scheduler-unavailable-background-color` | `var(--c-sys-color-fill-subtle)`                                                                                 | `background`                                                                                           |
| `--c-scheduler-virtual-height`               | `480px`                                                                                                 | Component styling                                                                                      |
| `--c-scheduler-weekday-count`                | `7`                                                                                                     | `grid-template-columns`                                                                                |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-scheduler-background-color: var(--c-sys-color-surface-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
