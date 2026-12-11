## Basic examples

### Basic usage

<demo src="./__demos__/SchedulerBasic.en-US.tsx"></demo>

## Views and layout

### Read-only agenda

Select an event in the agenda to read its title without changing the schedule.

<demo src="./__demos__/ScheduleViewsDemo.en-US.tsx"></demo>

### Layout Groups

<demo src="./__demos__/SchedulerGroupedLayout.en-US.tsx"></demo>

### Without Resources

<demo src="./__demos__/SchedulerNoResources.en-US.tsx"></demo>

### Resource Week

<demo src="./__demos__/SchedulerResourceWeek.en-US.tsx"></demo>

### Timeline

<demo src="./__demos__/SchedulerTimelineDays.en-US.tsx"></demo>

### Hidden Days

<demo src="./__demos__/SchedulerHiddenDays.en-US.tsx"></demo>

### Now Indicator

<demo src="./__demos__/SchedulerNow.en-US.tsx"></demo>

### Timeline Groups

Group resources by dimension. Zoom and scale affect the view.

<demo src="./__demos__/ScheduleResourcesDemo.en-US.tsx"></demo>

### Stacked Events

<demo src="./__demos__/SchedulerStacks.en-US.tsx"></demo>

### Switch timeline direction

Switch the reading direction of the resource timeline while keeping the same assignment.

<demo src="./__demos__/ScheduleDirection.en-US.tsx"></demo>

## Resources and assignments

### Resources

One shift appears in both assignees’ columns. Renaming it updates both cards.

<demo src="./__demos__/SchedulerMultiAssignment.en-US.tsx"></demo>

### Resource Cross Groups

Filter stations and assignees together, then switch between grouping by station first or by person first.

<demo src="./__demos__/SchedulerCrossGroups.en-US.tsx"></demo>

### Resource Dimensions

Use the dimension selector to switch between station and staff columns. Each dimension keeps its own filters.

<demo src="./__demos__/SchedulerResourceDimensions.en-US.tsx"></demo>

### Independent Assignments

Each assignment has its own ID and time block. The application uses a task ID to associate them.

<demo src="./__demos__/SchedulerIndependentAssignments.en-US.tsx"></demo>

### Assignment Load

The two overlapping assignments use 0.5 units each, filling the equipment’s capacity. Select a policy and try creating another booking in the same window.

<demo src="./__demos__/SchedulerAssignmentLoad.en-US.tsx"></demo>

### Virtual Resources

<demo src="./__demos__/VirtualScheduleDemo.en-US.tsx"></demo>

## Working hours and capacity

### Recurring and date-specific working hours

<demo src="./__demos__/SchedulerHours.en-US.tsx"></demo>

### Maintenance

<demo src="./__demos__/SchedulerMaintenance.en-US.tsx"></demo>

### Resource Capacity

<demo src="./__demos__/SchedulerResourceCapacity.en-US.tsx"></demo>

## Recurrence and calendars

### Recurring Events

Edit or delete one meeting in the week view and compare its siblings. Restoring exceptions preserves independently created events.

<demo src="./__demos__/SchedulerRecurrenceExceptions.en-US.tsx"></demo>

### Calendar Recurrence

Compare the 31st of each month with February 29. Choose whether a missing day falls back to the last day of its month.

<demo src="./__demos__/SchedulerCalendarRecurrence.en-US.tsx"></demo>

### Business Calendar

Mark Friday as a holiday and Saturday as a make-up day. The monthly close moves to the last working day, and closed dates reject bookings.

<demo src="./__demos__/SchedulerBusinessCalendar.en-US.tsx"></demo>

### Recurrence Following

Select an occurrence as the split point, then rename or cancel the series from that date. Earlier meetings retain their title and time.

<demo src="./__demos__/SchedulerRecurrenceFollowing.en-US.tsx"></demo>

### Zoned Recurrence

<demo src="./__demos__/ZonedRecurrenceDemo.en-US.tsx"></demo>

## Editing and interaction

### Drag Feedback

Move either card between workspaces. Drag its top or bottom edge to resize in 15-minute increments. Escape cancels the preview.

<demo src="./__demos__/SchedulerDragFeedback.en-US.tsx"></demo>

### Duplicate Events

Duplicate a timed, all-day, or unscheduled event. A new ID is assigned to the draft. Save after adjusting the time, or cancel to discard it.

<demo src="./__demos__/SchedulerDuplicateEvents.en-US.tsx"></demo>

### Event Dialog

Select a stacked event to open the editor. Try saving, cancelling, or viewing it in read-only mode.

<demo src="./__demos__/SchedulerEventDialog.en-US.tsx"></demo>

### Event Popover

Open an event summary or use an empty slot for quick creation. Choose Advanced edit to open the full editor.

<demo src="./__demos__/SchedulerEventPopover.en-US.tsx"></demo>

### Custom Cards

Drop a reusable template onto a time slot. Confirm its draft to save a new event, or cancel to reuse the template unchanged.

<demo src="./__demos__/SchedulerTemplateCards.en-US.tsx"></demo>

### Custom Event

Choose a business type to change the event’s appearance and editing permissions. Simulate a failed save and expand the request log to inspect the submitted data.

<demo src="./__demos__/SchedulerCustomEvent.en-US.tsx"></demo>

### Custom Editor

<demo src="./__demos__/CustomShiftEditorDemo.en-US.tsx"></demo>

### External Editor

Open a booking from the calendar or drop a template. A separate form handles edits and submits through Scheduler validation.

<demo src="./__demos__/SchedulerExternalEditor.en-US.tsx"></demo>

### Batch History

<demo src="./__demos__/ScheduleBatchDemo.en-US.tsx"></demo>

### Atomic Swap

<demo src="./__demos__/SchedulerAtomicSwap.en-US.tsx"></demo>

### Interaction Completion

<demo src="./__demos__/SelectRange.en-US.tsx"></demo>

### Advanced Planning

Follow the preparation, run, and acceptance dependencies. A move before preparation ends is rejected. The milestone consumes no capacity. Zoom preserves the time at the viewport center.

<demo src="./__demos__/SchedulerAdvancedPlanning.en-US.tsx"></demo>

## Async loading and saving

### Async Resources

<demo src="./__demos__/RemoteResourceDemo.en-US.tsx"></demo>

### Retry resource lookup and paging

<demo src="./__demos__/SchedulerResourceRetry.en-US.tsx"></demo>

### Remote Events

Change dates to load events for the visible range. Return to a cached date, simulate a failed request and retry, or change dates quickly to check that the latest response wins.

<demo src="./__demos__/SchedulerRemoteRange.en-US.tsx"></demo>

### Async Change

<demo src="./__demos__/ScheduleEditorDemo.en-US.tsx"></demo>

### Retry a failed save

Edit the shift title and save. The first attempt fails. Save again to commit the same draft.

<demo src="./__demos__/SchedulerSaveRetry.en-US.tsx"></demo>

### Load events by resource

Switch areas to request events for the current resource ID.

<demo src="./__demos__/SchedulerSourceDemo.en-US.tsx"></demo>

## Workflows and integration

### Equipment

Drop a work order onto a device and confirm its time. Maintenance disables booking on the scanner, and overlapping assignments are rejected.

<demo src="./__demos__/SchedulerEquipment.en-US.tsx"></demo>

### Calendar Integration

Simulate a remote update while a save is pending, import or export iCalendar text, and print the schedule in a separate window.

<demo src="./__demos__/SchedulerCalendarIntegration.en-US.tsx"></demo>

### Task Calendar Details

Open the event summary and look up the business record by its metadata ID. Closing an order uses its actual check-in and check-out times.

<demo src="./__demos__/SchedulerAttendanceDetails.en-US.tsx"></demo>

### Task Calendar Workbench

Filter the calendar by people or devices. Select tasks, then create an attendance order or drop tasks onto an existing order. Move orders, enter actual time, and close them. The viewer role can inspect orders.

<demo src="./__demos__/SchedulerTaskWorkbench.en-US.tsx"></demo>
