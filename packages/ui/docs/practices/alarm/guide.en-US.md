# Alarms & Incident Ops

Real-time incident triage table pairing P0/P1 severity filtering with non-disruptive drawer dispatch, telemetry snapshots, and recovery timelines.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Blocker banner | `CAlert` | Highlights unresolved P0 critical incidents at the top of the console |
| Severity triage table | `CRadioGroup` + `CTable` + `CTag` | Reserves red badges strictly for P0 blockers and orange for P1 warnings |
| Context dispatch drawer | `CDrawer` + `CDescriptions` + `CTextarea` + `CTimeline` | Displays fault snapshot, assignee controls, and chronological repair logs |

## Layout & Interaction Best Practices

1. **Disciplined severity colors**: Reserve red (`red`/`danger`) strictly for P0 service-blocking faults so critical incidents stand out immediately.
2. **Non-disruptive triage**: Dispatch and close tickets inside a side `CDrawer` so operators never lose sight of the live alarm feed.
