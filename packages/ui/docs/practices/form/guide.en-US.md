# Step Form

Break multi-group creation workflows into 3 focused steps with local draft persistence, pre-submit verification, and non-destructive retry recovery.

## Recommended Component Combination

| Responsibility | Components | Notes |
| --- | --- | --- |
| Step progress bar | `CSteps` | Keep horizontal wizards within 3 concise steps for instant orientation |
| Scoped form controls | `CForm` + `CInput` + `CInputNumber` + `CRadioGroup` | Validate only the active step before advancing |
| Review & recovery | `CDescriptions` + `CAlert` + `CResult` | Summarize parameters before commit and preserve input across network retries |

## Layout & Interaction Best Practices

1. **Local draft persistence**: Allow saving and restoring drafts so operators never lose partially entered fields.
2. **Non-destructive error handling**: Keep form state intact when gateway errors occur so users can retry with one click.
