# Approvals & Workflow

Master-detail approval workbench pairing a left-hand pending queue with right-hand lifecycle inspection, rejection comments, and audit history.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Master-detail layout | `CGrid` + `CList` + `CCard` | Switch requests on the left while inspecting full context on the right |
| Workflow stages | `CSteps` + `CDescriptions` | Visualizes sign-off progress alongside structured request parameters |
| Decision & audit log | `CDialog` + `CTextarea` + `CTimeline` | Captures mandatory rejection reasons and records chronological audit entries |

## Layout & Interaction Best Practices

1. **Continuous queue processing**: Keep reviewers inside the master-detail view so consecutive requests can be signed off without page reloads.
2. **Mandatory rejection rationale**: Require an explicit comment before rejecting a request so applicants know exactly how to revise it.
