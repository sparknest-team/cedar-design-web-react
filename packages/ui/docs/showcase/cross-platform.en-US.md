## Shared Conventions and Platform Differences

| Dimension | Cedar (Desktop) | Maple (Mobile) |
| --- | --- | --- |
| Business data model | Identical task title, department, and temporal model | Identical task title, department, and temporal model |
| Text entry (`Input`) | Inline `direct` typing | Inline `direct` typing |
| Selection, date & time | Anchored dropdown popups near the field | `editMode="popup"` bottom-sheet picker |
| Popup draft isolation | Immediate update in `direct` mode (or in-place `click` draft) | Draft isolated until confirmed; cancel preserves committed state |
| Component & token prefix | `C` / `c-` / `--c-*` | `Mp` / `mp-` / `--mp-*` |

Both libraries share prop names, controlled value contracts, and semantic design tokens while tailoring interaction ergonomics to desktop pointer/keyboard vs. mobile touch workflows.

## Size and Variant Geometry Comparison

Compare all five desktop control sizes (`xs`–`xl`) and three field variants (`outline`, `filled`, `standard`) across `Input`, `Select`, multi-select tags, and date-range fields:

<demo src="../src/field-decorator/__demos__/ControlSizes.en-US.tsx"></demo>

[Back to Features and scenarios](doc:showcase) · [Next: Consistent forms →](doc:showcase/forms)
