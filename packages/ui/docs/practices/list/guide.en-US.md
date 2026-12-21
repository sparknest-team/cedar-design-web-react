# Query List

Standard enterprise ledger pattern combining structured filtering, status-rich tables, non-disruptive drawer editing, and guarded archival.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Structured filter bar | `CFilterForm` | Aligns keyword, region, and status filters with built-in reset controls |
| Data table | `CTable` + `CTag` + `CProgress` | Pairs semantic status badges with utilization bars and recoverable empty states |
| In-place edit & guard | `CDrawer` + `CPopconfirm` | Edits records without losing scroll context and guards destructive archival |

## Layout & Interaction Best Practices

1. **Self-recovering empty state**: Provide an explicit reset button whenever active filters return zero rows.
2. **Preserve table context**: Open a side `CDrawer` for single-row edits so operators keep their current filter and page state.
