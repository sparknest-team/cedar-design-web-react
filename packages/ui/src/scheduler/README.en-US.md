# Scheduler

When rows are inserted above the viewport, the virtual resource timeline keeps the first visible resource in view, including when it is at the top of the list. [Virtual timeline example](./__demos__/VirtualScheduleDemo.en-US.tsx).

Scheduler follows the nearest native `dir` or `ConfigProvider` direction. Switching direction preserves the timeline’s inline scroll position and cancels any active drag or resize. [Timeline direction example](./__demos__/ScheduleDirection.en-US.tsx).

Enable `dragToCreate` to select empty time slots in day, week and resource-day views. On a touch screen, hold before dragging to select a range. A quick swipe scrolls the grid, and placing a second finger cancels the selection. [Select a time range](./__demos__/SelectRange.en-US.tsx).

Import `schedulerProps` from `@cedar-design/ui-react/scheduler`. Use `Scheduler.setPropsDefaults({ resourceLabel: "Meeting rooms" })` to label the resource controls across instances, or pass `resourceLabel` to one scheduler. When the time grid first appears, `initialScrollMinute` positions it at the specified number of minutes after midnight. Subsequent renders preserve the user’s scroll position.

Import Scheduler from `@cedar-design/ui-react/scheduler` and its styles from `@cedar-design/ui-react/scheduler/style`. Event end times are exclusive. Use local date strings for all-day events and ISO strings with time zone offsets for timed events.

Control navigation with `date`, `mode`, `onDateChange` and `onModeChange`, or initialize the calendar with `defaultDate` and `defaultMode`. The calendar calls `onRangeChange` on mount and when the date range changes. In week, month and agenda views, `hiddenDays` hides weekdays while preserving a continuous query range.

Supply resources through `resources` and associate events using `resourceIds`. The resource timeline supports day and hour scales. The resource day view shows one time column per resource.

Use `value` with `onValueChange` for controlled editing, or use `defaultValue` to keep edits locally. Use the editor to change times, all-day events, milestones and resource assignments. You can also unschedule, duplicate or delete an event. Set `editable={false}` and handle `onEditorRequest` for a custom editor. Read-only calendars still allow viewing event details.

Use `renderToolbarExtra` to add content before the create button. To replace the entire toolbar, use `renderToolbar`. It receives the current date and mode, `navigate(direction)` to move by view, and `create()` to start an event.

## Shift calendar

```tsx
import { useState } from "react";

const shifts = [{ id: "inspect", title: "Morning inspection", start: "2026-06-09T08:00", end: "2026-06-09T09:00", resourceIds: ["dock"] }];
const resources = [{ id: "dock", label: "Receiving dock" }];

export default function ShiftCalendar() {
  const [selected, setSelected] = useState("");
  return <>
    <CScheduler defaultDate="2026-06-09" defaultMode="agenda" value={shifts} resources={resources}
      renderToolbarExtra={({ date }) => <time>{date.toLocaleDateString("en-US")}</time>}
      readOnly onEventClick={event => setSelected(event.title)} />
    <output>{selected}</output>
  </>;
}
```

Use `beforeChange` to check an individual change. Returning `false` keeps the draft available for retry. An exception is reported through `onChangeError`. The editor locks during asynchronous saves and discards a pending save if event data or permissions change.

Set a resource’s `capacity` to limit simultaneous assignment units. Set `allowOverlap={false}` to check for overlapping resource bookings. Define availability using `workingHours`, `dateWorkingHours` and `disabledRanges`. Violations block saves by default. Use `rulePolicy` to allow or warn about capacity, conflicts or unavailable time independently. Successful saves report warnings through `onRuleWarning`. Invalid availability configurations and dependency violations always block saves.

## Editing shifts

Open Dock handover to change its times and assignment units. Duplicating opens a new draft that is added to the calendar when saved.

Switch to the month view and drag a shift to a different date. The shift keeps its start time and duration. Press Escape during the drag to cancel.

In week and resource day views, drag either edge of a shift to resize it. Dragging a timed shift into the all-day row converts it to a one-day event. Dragging it back into a time slot gives it a duration of one snap interval. Moving between resource columns within the same dimension preserves other participants.

```tsx
import { useState } from "react";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";

const resources = [{ id: "dock", label: "Receiving dock", capacity: 1 }];

export default function ShiftEditor() {
  const [events, setEvents] = useState<SchedulerEvent[]>([{
    id: "inspection", title: "Dock handover", start: "2026-06-09T08:00", end: "2026-06-09T09:00",
    resourceIds: ["dock"], resourceDetails: { dock: { units: 1, role: "Shift lead" } },
  }]);
  const [notice, setNotice] = useState("");
  return <>
    <CScheduler defaultDate="2026-06-09" defaultMode="agenda" value={events}
    resources={resources} rulePolicy={{ capacity: "warn" }} showAssignmentDetails onValueChange={setEvents}
      beforeChange={({ event, type }) => {
        if (type !== "remove" && !event.resourceIds?.length) {
          setNotice("Assign a resource before saving the event.");
          return false;
        }
        setNotice("");
      }} />
    <output>{notice}</output>
  </>;
}
```

Use the `transaction(changes)` method on a `SchedulerInstance` ref to submit creates, updates or removals together. It returns `Promise<boolean>`. A successful proposal resolves to `true`; with a controlled value, the parent still needs to accept the proposal. A rejected, busy or read-only operation resolves to `false`.

`change(change)` submits a single change through the same validation and persistence hooks. `duplicateEvent(id)` uses the saved event to open a new draft with a fresh ID. It returns `true` when the draft opens or reaches `onEditorRequest`. Saving the draft is a separate operation. Use `goToDate(date)` to navigate, and accept `onDateChange` when the date is controlled.

Enable `history` to undo and redo from the toolbar or component ref. Each batch occupies one entry. The default limit is 20 entries and can be changed with `historyLimit`. Controlled calendars record a proposal after the parent supplies the accepted value. An external replacement clears obsolete history. Undo and redo pass through the transaction guards.

## Batch scheduling

Enable Select events, select both shifts, then choose Move one day. Moving, assigning a resource and deleting submit all selected changes together. Use `beforeTransaction` to guard the complete proposal. It takes precedence over `beforeChange`. When only a single-change guard is supplied, multi-event operations are rejected.

```tsx
import { useRef, useState } from "react";
import type { SchedulerInstance } from "@cedar-design/ui-react/scheduler";

const shifts = [
  { id: "inspect", title: "Forklift inspection", start: "2026-06-09T08:00", end: "2026-06-09T09:00" },
  { id: "handover", title: "Handover log", start: "2026-06-09T09:00", end: "2026-06-09T10:00" },
];

export default function BatchSchedule() {
  const scheduler = useRef<SchedulerInstance>(null);
  const [added, setAdded] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [updated, setUpdated] = useState(0);
  return <>
    <button type="button" disabled={added} onClick={async () => {
      await scheduler.current?.transaction(shifts.map(event => ({
        type: "create", event: { ...event, id: event.id + "-backup", title: event.title + " (backup)" },
      })));
    }}>Add two backup shifts</button>
    <CScheduler ref={scheduler} defaultDate="2026-06-09" defaultMode="agenda" defaultValue={shifts} selectable history historyLimit={10}
      selectedKeys={selected} onSelectedKeysChange={setSelected}
      onTransaction={(events, transaction) => {
        setAdded(events.some(event => event.id === "inspect-backup"));
        setUpdated(transaction.changes.length);
      }} />
    <output>Events updated {updated}</output>
  </>;
}
```

## Scheduling by resource dimension

Use the sidebar to filter by location or crew. Events may match any selected resource within a dimension and must match every active dimension. Editing the location retains the crew and unresolved resource IDs. Use `resourceDimension` to control the displayed axis in resource day and timeline views.

The timeline groups crews by location. Click a location to collapse its rows. Creating a shift in a row assigns both its location and its crew.

Clear the checkbox to group by resource type with `resourceGroupBy`. An empty key appears as “Unassigned”. Use `expandedKeys` and `onExpandedKeysChange` to control expansion.

`showResourceLoad` displays peak occupancy over the current range. With one unit used at a location of capacity two, the bar reads 50%. Filtering shifts preserves the load from the full schedule.

Drag a shift to another row to move its date and resources while retaining other participants. On the hourly scale, drag either edge to adjust the start or end time. Hold the pointer near the scrolling area’s edge to reach a later time or another resource. Press Escape to cancel without moving the shift.

On a touch screen, swipe to scroll the timeline. Hold a shift for 350 milliseconds before dragging it to move it, or tap to open its editor.

Select “Preview office shift” to display an unsaved proposal using `previewEvent`. Clearing the checkbox removes it. Previews do not consume resource capacity or add undo history.

Drag the inspection template from the sidebar to a resource row to open a 45-minute draft. Save it, then drag the same template again to create another shift. External editors receive an `onEditorRequest` with `source` set to `"drop"`.

```tsx
import { useState } from "react";

const dimensions = [{ id: "room", label: "Location" }, { id: "team", label: "Crew" }];
const resources = [
  { id: "dock", label: "Dock", dimensionId: "room", capacity: 2 },
  { id: "office", label: "Office", dimensionId: "room" },
  { id: "east", label: "East crew", dimensionId: "team" },
];
const shifts = [{
  id: "intake", title: "Inventory intake", start: "2026-06-09T09:00", end: "2026-06-09T10:00",
  resourceIds: ["dock", "east", "legacy-42"],
}];

const proposal = {
  id: "proposal", title: "Proposed shift", start: "2026-06-09T11:00", end: "2026-06-09T12:00",
  resourceIds: ["office", "east"],
};

export default function ResourceSchedule() {
  const [crossGroup, setCrossGroup] = useState(true);
  const [showProposal, setShowProposal] = useState(false);
  return <>
    <label><input type="checkbox" checked={crossGroup} onChange={event => setCrossGroup(event.target.checked)} /> Group by location and crew</label>
    <label><input type="checkbox" checked={showProposal} onChange={event => setShowProposal(event.target.checked)} /> Preview office shift</label>
    <CScheduler previewEvent={showProposal ? proposal : undefined} defaultDate="2026-06-09" defaultMode="resource-timeline" defaultValue={shifts}
      renderSidebarExtra={({ startDrag, cancelDrag, disabled }) => <button type="button" draggable={!disabled}
        disabled={disabled} onDragEnd={cancelDrag} onDragStart={event => startDrag({
          title: "Site inspection", duration: 45, description: "Check the receiving records",
        }, event)}>Drag inspection template</button>}
      resources={resources} showResourceLoad resourceDimensions={dimensions} resourceGroupDimensions={crossGroup ? ["room", "team"] : []}
      resourceGroupBy={resource => dimensions.find(dimension => dimension.id === resource.dimensionId)?.label ?? ""} />
  </>;
}
```

## Remote resource directory

Open the sidebar resource picker to search by name or load the next page. The shift resolves West depot by ID and displays its name before you reach its page.

```tsx
import type { SchedulerRequestResources, SchedulerResolveResources } from "@cedar-design/ui-react/scheduler";

const directory = [
  { id: "north", label: "North depot" },
  { id: "south", label: "South depot" },
  { id: "west", label: "West depot" },
];
const shifts = [{ id: "delivery", title: "Inbound shift", start: "2026-06-09T09:00", end: "2026-06-09T10:00", resourceIds: ["west"] }];

const resolveResources: SchedulerResolveResources = async (ids, { signal }) => {
  signal.throwIfAborted();
  return directory.filter(resource => ids.includes(resource.id));
};
const requestResources: SchedulerRequestResources = async ({ query, cursor, signal }) => {
  signal.throwIfAborted();
  const matches = directory.filter(resource => resource.label.toLowerCase().includes(query.toLowerCase()));
  const start = Number(cursor ?? 0);
  const end = start + 1;
  return { items: matches.slice(start, end), nextCursor: end < matches.length ? String(end) : undefined };
};

export default function DepotSchedule() {
  return <CScheduler defaultDate="2026-06-09" defaultMode="agenda" defaultValue={shifts}
    resolveResources={resolveResources} requestResources={requestResources} />;
}
```

## Large resource timelines

Use `virtualListProps` to set the viewport height, estimated row height and number of extra rows on each side. Scroll to Room 250 to see its equipment check.

Use the toolbar buttons to zoom between 50% and 400%. Zooming keeps the time at the center of the viewport. Changing direction preserves the offset from the start of the time axis. Use `zoom` and `onZoomChange` for controlled zoom, or set the initial value with `defaultZoom`. Set `showDateHeader={false}` to hide the grouped date header.

Bring the shifts in Rooms 250 and 251 into view to see the arrow from the end of the equipment check to the start of the room handover. Reversing the layout keeps the arrow on the same time endpoints.

```tsx
import { useState } from "react";

const resources = Array.from({ length: 500 }, (_, index) => ({
  id: String(index + 1), label: `Room ${index + 1}`,
}));
const shifts = [{ id: "audit", title: "Equipment check", start: "2026-06-09T09:00", end: "2026-06-09T10:30", resourceIds: ["250"] },
  { id: "handover", title: "Room handover", start: "2026-06-09T11:00", end: "2026-06-09T12:00", resourceIds: ["251"] }];
const dependencies = [{ id: "handover-after-audit", fromId: "audit", toId: "handover" }];

export default function RoomTimeline() {
  const [rtl, setRtl] = useState(false);
  return <>
    <label><input type="checkbox" checked={rtl} onChange={event => setRtl(event.target.checked)} /> Right-to-left layout</label>
    <CScheduler dir={rtl ? "rtl" : "ltr"} defaultDate="2026-06-09" defaultMode="resource-timeline" defaultScale="hour"
    resources={resources} dependencies={dependencies} defaultValue={shifts} virtualListProps={{ height: 240, estimatedSize: 64, buffer: 3 }} showSidebar={false} />
  </>;
}
```

## Custom shift editor

Select a shift to rename it. The editor receives a draft and locks the input while saving. It can display localized validation or save errors and allow another attempt.

`renderEditor` · `SchedulerEditorSlotProps` · `save(event?)` · `remove()` · `duplicate()` · `close()`

```tsx
import { useState } from "react";
import type { SchedulerEditorSlotProps } from "@cedar-design/ui-react/scheduler";

function ShiftForm({ event, errorMessage, pending, readonly, save, close }: SchedulerEditorSlotProps) {
  const [title, setTitle] = useState(event.title);
  return <form onSubmit={e => { e.preventDefault(); save({ ...event, title }); }}>
    <label>Shift name<input value={title} disabled={pending || readonly} onChange={e => setTitle(e.target.value)} /></label>
    {errorMessage && <p role="alert">{errorMessage}</p>}
    <button type="submit" disabled={pending || readonly}>Save name</button>
    <button type="button" disabled={pending} onClick={close}>Discard edits</button>
  </form>;
}

export default function CustomShiftEditor() {
  return <CScheduler defaultDate="2026-06-09" defaultMode="agenda"
    defaultValue={[{ id: "night", title: "Night inspection", start: "2026-06-09T20:00", end: "2026-06-09T21:00" }]}
    renderEditor={controls => <ShiftForm key={controls.event.id} {...controls} />} />;
}
```

Use `SchedulerEditorSlotProps` for a custom editor and `SchedulerEmits` for event handlers. `SchedulerEditorAction` distinguishes creating from editing. Editor commands apply to the open request. After closing and reopening the editor, use the new commands even when editing the same event.

## Calendar adapters

Import the optional engines from `@cedar-design/ui-react/scheduler/adapters`. The entry exports RRULE expansion and IANA time zone helpers, iCalendar import and export, printable HTML, and the memory calendar provider. For a timed series, use the event's start as the recurrence seed and pass the IANA time zone separately. Pass absolute instants to `excludeDates` to skip individual occurrences. [Weekly recurrence across a daylight saving time change](./__demos__/ZonedRecurrenceDemo.en-US.tsx).
