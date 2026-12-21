# Inspection Scheduling

Visual calendar scheduling built on `CScheduler` to coordinate station electrical inspections, firmware maintenance windows, and field engineer shifts.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Timeline canvas | `CScheduler` | Native day/week/month views with time-grid rendering and interactive events |
| Layer filter | `CPageHeader` + `CRadioGroup` | Toggles between all schedules, electrical inspections, and firmware windows |
| Quick booking dialog | `CDialog` + `CForm` + `CRadioGroup` | Captures target station, engineer, and time slot and projects directly onto the grid |

## Layout & Interaction Best Practices

1. **Maximize horizontal calendar width**: Consolidate layer filters and creation actions into a single top toolbar so the week grid stays legible.
2. **Structured event titles**: Prefix event titles with `[Type] Station · Engineer` so dispatchers can scan shift load at a glance.
