`Scheduler` powers multi-view calendar planning and resource allocation, modeling staff shifts, workstations, equipment, and rooms with concurrency limits and maintenance windows.

## 1. Drag Rescheduling, Edge Resizing, and Escape Cancellation

1. Drag an event block to inspect live drop-target previews and projected start/end timestamps.
2. Resize event edges to observe step snapping.
3. Press `Escape` mid-drag to cancel and confirm committed schedule data remains untouched.

<demo src="../src/scheduler/__demos__/SchedulerDragFeedback.en-US.tsx"></demo>

## 2. Unified Resource Model for Staff and Equipment

Model equipment work orders, multi-resource assignments, and maintenance windows through one resource schema, extending domain metadata and custom event slots cleanly:

<demo src="../src/scheduler/__demos__/SchedulerEquipment.en-US.tsx"></demo>

Further reading: [Scheduler](doc:components/scheduler) · [Inspection scheduling practice template](doc:practices/schedule)

[Back to Features and scenarios](doc:showcase) · [Next: Component comparisons →](doc:showcase/components)
