Across field lookups, section refreshes, and modal confirmation guards, pending feedback should **preserve layout geometry without jitter, retain user input, and allow immediate retry when an async guard rejects**.

## 1. Field Spinner vs. Bottom Progress Bar (`loadingMode`)

Compare `FieldDecorator`'s inline spinner (`default`) and bottom progress bar (`line`) modes while verifying that control height and typed content stay completely stable:

<demo src="../src/field-decorator/__demos__/FieldDecoratorLoading.en-US.tsx"></demo>

## 2. Scoped Region Loading Overlays (`Loading` / `LoadingOverlay`)

Mask a specific card, table, or dashboard region during async refreshes while keeping surrounding navigation and controls interactive:

<demo src="../src/loading/__demos__/OverlayDemo.en-US.tsx"></demo>

## 3. Drawer Async Close Guard (`Drawer` `beforeClose`)

Run async validation or save checks inside `beforeClose`: action buttons display pending state automatically, and rejected checks keep the drawer open with user edits intact:

<demo src="../src/drawer/__demos__/Guard.en-US.tsx"></demo>

## 4. Popconfirm Async Action Guard (`Popconfirm` `beforeClose`)

Attach async confirmation guards to lightweight inline actions so the popover stays anchored while awaiting completion and supports immediate retry on failure:

<demo src="../src/popconfirm/__demos__/PopconfirmGuard.en-US.tsx"></demo>

Further reading: [Loading](doc:components/loading) · [FieldDecorator](doc:components/field-decorator) · [Drawer](doc:components/drawer) · [Popconfirm](doc:components/popconfirm)

[Back to Features and scenarios](doc:showcase) · [Next: Data workbench →](doc:showcase/data-workbench)
