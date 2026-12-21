# Warehouse & Asset Flow

Inventory ledger for spare modules, liquid-cooled cables, and battery packs featuring safety-stock indicators and cross-depot transfer drawers.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Inventory KPIs | `CGrid` + `CCard` + `CStatistic` | Summarizes total stock units, low-stock SKUs, and daily transfers |
| Stock ledger | `CTable` + `CProgress` + `CTag` | Highlights items below safety thresholds with warning progress bars |
| Transfer drawer | `CDrawer` + `CForm` + `CInputNumber` | Validates transfer quantities against available stock and updates balances live |

## Layout & Interaction Best Practices

1. **Visual stock health**: Pair numeric stock counts with `CProgress` ratios so low-stock risks stand out immediately.
2. **Guard against over-allocation**: Cap `CInputNumber` at the current available balance to prevent negative inventory.
