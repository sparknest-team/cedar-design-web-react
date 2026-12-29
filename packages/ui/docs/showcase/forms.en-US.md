Enterprise forms need uniform geometry across heterogeneous controls while coordinating read-pretty views, editing drafts, validation rules, and save-failure recovery. Cedar composes these workflows through shared `FieldDecorator` chrome and `Form` presentation inheritance.

## 1. Complete a Workflow with Failure Recovery

1. Trigger validation with an empty task title to inspect inline required feedback.
2. Populate sample values to enter confirmation preview, or step back to adjust fields.
3. Enable simulated save failure and submit: the form retains your draft without corrupting committed records.
4. Retry submission to record the settled snapshot.

<demo src="../src/form/__demos__/InspectionTaskWorkflow.en-US.tsx"></demo>

## 2. Compare Sizes and Variants Across Field Families

Switch across five control heights and three visual variants to inspect alignment, affixes, and overflow tags across `Input`, `Select`, and temporal range fields:

<demo src="../src/field-decorator/__demos__/ControlSizes.en-US.tsx"></demo>

## 3. Transition Smoothly Between Reading and In-Place Editing

1. Choose `click` or `dblclick` edit mode to activate in-place field editors.
2. Edit a value and cancel (`Escape`) to verify committed data stays untouched; edit again and confirm to commit.
3. Toggle `readPretty` to compare inherited presentation settings against field-level overrides.

<demo src="../src/form/__demos__/FormFieldPresentation.en-US.tsx"></demo>

Further reading: [Form](doc:components/form) · [Input](doc:components/input) · [Select](doc:components/select) · [Empty values and reading placeholders](doc:guide/empty-values)

[Back to Features and scenarios](doc:showcase) · [Next: Themes and branding →](doc:showcase/themes)
