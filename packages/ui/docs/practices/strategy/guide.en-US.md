# Hierarchy & Strategy

Resizable left-tree / right-table architecture for managing region-scoped protection thresholds, dynamic tariffs, and firmware rollout policies.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Resizable split pane | `CSplit` | Lets administrators widen the hierarchy pane for deep node labels |
| Hierarchy navigation | `CTree` | `selectedValues` drives the active policy scope on the right |
| Scoped rules & tuning | `CSection` + `CTable` + `CSwitch` + `CDrawer` | Combines instant inline enable/disable switches with drawer threshold editing |

## Layout & Interaction Best Practices

1. **Always display active scope in the right header**: Echo the selected tree node label above the table to prevent accidental edits in the wrong region.
2. **Separate toggles from parameter tuning**: Commit boolean switches immediately, and isolate threshold edits inside a side `CDrawer`.
