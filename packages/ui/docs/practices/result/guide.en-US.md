# Results & Recovery

Standardized feedback templates for submission receipts, partial rollout warnings, 403 permission blocks, and 500 service retries.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Primary status visual | `CResult` | Covers `success`, `warning`, `403`, and `500` with concise outcome headlines |
| Receipt & diagnostics | `CDescriptions` + `CAlert` | Surfaces reference IDs, trace IDs, or offline gateway details |
| Recovery actions | `CSpace` + `CButton` | Always provide an actionable primary button (retry, request access, or inspect) |

## Layout & Interaction Best Practices

1. **Never render a dead-end error**: Pair every failure status with a diagnostic trace ID and an immediate recovery action.
2. **Clear button hierarchy**: Use solid `status="primary" variant="default"` for the primary next step and outline buttons for secondary navigation.
