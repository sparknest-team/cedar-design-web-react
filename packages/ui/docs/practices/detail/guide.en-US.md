# Business Detail

Canonical detail view for asset transfer orders, station archives, and engineering tickets with lifecycle progress, structured metadata, and audit trails.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Header & primary actions | `CPageHeader` + `CTag` | Displays status badge next to title and primary workflow buttons on the right |
| Lifecycle progress | `CCard` + `CSteps` | Highlights current workflow stage using 1-based `modelValue` |
| Structured metadata | `CSection` + `CDescriptions` | Aligns key-value fields in a clean 3-column grid |
| Checklist & audit log | `CTabs` + `CCheckbox` + `CTimeline` | Separates safety checks and chronological audit records cleanly |

## Layout & Interaction Best Practices

1. **Clear visual hierarchy**: Keep status, lifecycle steps, and core metadata above the fold; group secondary records into `CTabs`.
2. **Traceable state mutations**: Append an audit entry whenever operators advance stages or complete safety checks.
