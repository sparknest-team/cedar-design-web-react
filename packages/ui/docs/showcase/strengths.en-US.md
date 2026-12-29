Cedar's strengths show up both inside individual components and across multi-component conventions and end-to-end workflows. This page organizes 23 capability highlights—each backed by live runnable demos—across **system-level conventions, scenario composition, interaction and data contracts, domain components, and engineering guarantees**.

## What to Highlight First in Walkthroughs

- **Cross-component consistency**: Switch sizes and variants across text inputs, selects, and temporal fields simultaneously to see how shared field chrome keeps forms aligned.
- **Reading-to-editing loop**: Edit, cancel, confirm, and retry after a simulated rejection while comparing draft state against committed values.
- **Business data binding**: Resolve display names from stored IDs, search remote candidates, and trigger contextual person actions.
- **Complex domain composition**: Combine column governance, file staging, and transactional resource scheduling with failure recovery.

## System-Level Strengths

### 1. Desktop and mobile share one public contract

Sizes, variants, controlled value bindings, and theme semantics align across platforms while interaction density adapts to the device: Cedar edits inline near the field, whereas Maple opens selection and temporal fields inside draft-confirming Popups.

[Explore Desktop and mobile](doc:showcase/cross-platform) · Related: [Button](doc:components/button), [Input](doc:components/input), [Select](doc:components/select), [Form](doc:components/form)

### 2. Theming scales from brand seeds to shared archetypes and local scopes

Brand ramps, semantic roles, shared component archetypes (`--c-sys-popup-*`, `--c-sys-option-*`), and per-component tokens are cleanly layered—supporting perceptual OKLCH generation via `Themes.fromSeed`, light/dark switching, and nested `ThemeProvider` scopes.

[Open Theming](doc:themes) · Related: [ConfigProvider](doc:components/config-provider), [ThemeProvider](doc:components/theme-provider), [FieldDecorator](doc:components/field-decorator)

### 3. Consistent field geometry and chrome across controls

`Input`, `Select`, `Cascader`, and temporal fields share `FieldDecorator` geometry across five sizes (`xs`–`xl`), three variants (`outline` / `filled` / `standard`), affixes, and clear affordances.

[Open FieldDecorator](doc:components/field-decorator) · Related: [Input](doc:components/input), [Textarea](doc:components/textarea), [Select](doc:components/select), [Date](doc:components/date)

### 4. One field handles both reading and editing

`Form`, `Form.Item`, and individual controls inherit `readPretty`, `emptyText`, and `editMode` (`direct` / `click` / `dblclick`), with per-field overrides whenever needed.

[Explore Consistent forms](doc:showcase/forms) · Related: [Form](doc:components/form), [InputNumber](doc:components/input-number), [PeopleSelect](doc:components/people-select), [Upload](doc:components/upload)

### 5. Temporal fields and standalone panels are cleanly separated

Trigger-based fields (`Date`, `DateRange`, `Time`, `TimeRange`) and embeddable panels (`DatePicker`, `DateRangePicker`, `TimePicker`, `TimeRangePicker`) expose distinct entry points while sharing disabled-date rules, shortcuts, and endpoint grouping contracts.

[Open Date](doc:components/date) · [Open DateRange](doc:components/date-range) · [Open Time](doc:components/time) · [Open TimeRange](doc:components/time-range)

## Scenario Composition

### 6. Filtering, row actions, and KPIs derive from one data model

Filter queries, row status transitions, empty-result recovery, and summary counts stay synchronized from a single source of truth.

[Open Data workbench](doc:showcase/data-workbench) · Related: [Table](doc:components/table), [FilterForm](doc:components/filter-form)

### 7. Field validation flows cleanly into preview, failure retention, and retry

Compose `Form` validation, confirmation preview, and async persistence so failed saves preserve user drafts while successful retries record committed snapshots.

[Open Consistent forms](doc:showcase/forms) · Related: [Form](doc:components/form), [Input](doc:components/input), [Select](doc:components/select)

## Interaction and Data Contracts

### 8. Deferred editing with draft, async commit guard, and recovery semantics

In-place deferred editing (`click` / `dblclick`) and `beforeCommit` guards separate temporary drafts from committed state, keeping the editor open on failure so users can correct input immediately.

[Open Form](doc:components/form) · Related: [Switch](doc:components/switch), [Input](doc:components/input)

### 9. Active option highlight, search query, draft, and committed value stay separate

Opening menus, typing filter queries, or navigating options via keyboard never triggers accidental form commits; model updates fire only upon intentional selection or confirmation.

[Open Select](doc:components/select) · Related: [AutoComplete](doc:components/auto-complete), [Cascader](doc:components/cascader), [TreeSelect](doc:components/tree-select)

### 10. Remote candidate search is decoupled from selected-ID resolution

Candidate search queries and selected-ID label resolution connect to independent service callbacks with automatic stale-request cancellation.

[Open Async selection](doc:showcase/async-selection) · Related: [PeopleSelect](doc:components/people-select), [Select](doc:components/select)

### 11. Display formatting is separated from numeric values

`InputNumber` pairs `formatter` and `parser` with precision, step, and min/max bounds while keeping the committed model a clean JavaScript `number`.

[Open InputNumber](doc:components/input-number)

### 12. Upload preparation, cancellation, and file replacement isolate stale handles

`Upload` isolates `beforeAdd` validation, manual upload triggers, cancellation, and retry states, re-checking count and accept constraints whenever files are replaced.

[Open Upload](doc:components/upload)

### 13. Overlay visibility, async close guards, and focus restoration work in concert

`beforeClose` hooks on `Dialog`, `Drawer`, and `Popconfirm` provide `AbortSignal` cancellation and pending feedback, while nested layers handle `Escape` top-down and restore trigger focus reliably.

[Explore Loading and waiting](doc:showcase/loading) · Related: [Dialog](doc:components/dialog), [Drawer](doc:components/drawer), [Popconfirm](doc:components/popconfirm), [Trigger](doc:components/trigger)

## Domain Component Capabilities

### 14. Person fields connect directly to custom business actions

`PeopleSelect` reuses standard selection chrome while exposing avatar, department, and read-mode action slots without coupling to a proprietary chat SDK.

[Open PeopleSelect](doc:components/people-select)

### 15. Composable, persistence-agnostic table column governance

`TableColumnManager` and `useTableColumnManager` emit structured visibility, grouping, ordering, pinning, and width state that applications can persist to `localStorage` or backend APIs.

[Open TableColumnManager](doc:components/table-column-manager)

### 16. Strongly typed business row table configurations

`defineTableConfig<Row>()` threads your business row TypeScript type through column definitions, sorters, filters, and custom cell renderers.

[Open Table](doc:components/table)

### 17. Local file capture, directory drop, clipboard paste, and custom uploaders

Use `Upload` purely for client-side file, directory, or clipboard capture without an upload endpoint, or build custom upload UIs atop the `useUploader` Hook.

[Open Upload](doc:components/upload)

### 18. Unified resource and concurrency capacity model in Scheduler

`Scheduler` models staff, workstations, equipment, and rooms through one resource contract with concurrency limits, working hours, and maintenance blocks.

[Explore Resource scheduling](doc:showcase/scheduling) · [Open Scheduler](doc:components/scheduler)

### 19. Atomic batch transactions with undo and redo

`scheduler.transaction(...)` validates multi-event swaps against final settled state and integrates with async persistence plus `undo()` / `redo()` history.

[Open Scheduler](doc:components/scheduler)

### 20. Dependencies, zero-duration milestones, and resource load views

Resource timelines express task dependencies, milestones, multi-scale zoom, and capacity utilization summaries.

[Open Scheduler](doc:components/scheduler)

### 21. Tree-shakable calendar adapters for RRULE, IANA time zones, and iCalendar

`@cedar-design/ui-react/scheduler/adapters` provides `RRULE` recurrence expansion, DST-aware time-zone conversion, `.ics` import/export, and print HTML generation without bloating the core bundle.

[Open Scheduler](doc:components/scheduler)

## Engineering Guarantees

### 22. Headless hooks and core engines are independently importable

`useUploader`, `useTableColumnManager`, `@cedar-design/ui-react/table/core`, and `@cedar-design/ui-react/scheduler/core` are exposed as dedicated subpaths for custom UI composition.

### 23. Lifecycle-safe async scheduling across unmount and React 19 `<Activity>`

Debounced searches, async option loaders, IME composition drafts, virtual scrollers, and drag sessions automatically abort stale work on unmount or `<Activity mode="hidden">`.

## Continue Exploring Component by Component

Visit [Component comparisons](doc:showcase/components) to search and filter interactive demos across every component group.
