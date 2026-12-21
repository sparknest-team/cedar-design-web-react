# Resource Cards

Responsive card grid tailored for charging clusters, edge gateways, and compute nodes where visual health metrics outweigh dense tabular columns.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Search & status filter | `CSearch` + `CRadioGroup` | Lightweight toolbar pairing keyword search with status pills |
| Responsive grid | `CGrid` + `CCard` | Scales smoothly from 1 to 3 columns across desktop viewports |
| Telemetry & toggle | `CTag` + `CProgress` + `CSwitch` | Shows live load and dispatch toggle directly on each card |

## Layout & Interaction Best Practices

1. **Restrained card density**: Limit each card to identity, semantic status tag, 1–2 key metrics, and a clear inspect action.
2. **Immediate toggle feedback**: Inline dispatch switches should update card status in place and emit a concise toast confirmation.
