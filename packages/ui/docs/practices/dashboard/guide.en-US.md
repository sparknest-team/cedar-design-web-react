# Operations Dashboard

Aggregate regional operational KPIs, capacity distribution, and priority tasks under a single synchronized filter scope.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Header & scope switcher | `CPageHeader` + `CRadioGroup` | Switch regions with compact segmented pills instead of heavy filter forms |
| KPI summary row | `CGrid` + `CCard` + `CStatistic` | Keep 3 to 4 cards per row for clean alignment and quick scanning |
| Capacity breakdown | `CSection` + `CProgressGroup` | Express online, peak-shaving, and maintenance shares without chart bloat |
| Priority queue | `CSection` + `CList` + `CTag` | Surface actionable tasks and recalculate KPIs immediately upon resolution |

## Layout & Interaction Best Practices

1. **Single filter source of truth**: Switching regions must update KPI cards, progress breakdowns, and task queues simultaneously.
2. **Focused first screen**: Keep the dashboard dedicated to triage and quick dispatch; defer multi-field editing to drawers or list pages.
