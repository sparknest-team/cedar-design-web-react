Enterprise data workbenches combine multi-field query bars, interactive tables, user-customizable columns, and batch file intake. Cedar keeps `FilterForm`, `Table`, `TableColumnManager`, and `Upload` decoupled so your application owns the single source of truth.

## 1. Synchronized Filtering, Row Actions, and Summary KPIs

Filter records, update row statuses, and test empty-result recovery while summary counters and table rows stay derived from the same state array:

<demo src="../src/table/__demos__/ShipmentWorkbench.en-US.tsx"></demo>

## 2. Composable Table Column Governance

Open the column manager to toggle grouped column visibility, reorder columns, or pin left/right edges. Canceling discards draft edits; confirming emits structured state ready for `localStorage` or backend persistence:

<demo src="../src/table-column-manager/__demos__/ColumnManagerGrouped.en-US.tsx"></demo>

## 3. Directory Intake and Clipboard Image Capture

Capture entire local folders or paste screenshots directly from the clipboard without requiring an immediate remote upload endpoint:

<demo src="../src/upload/__demos__/Directory.en-US.tsx"></demo>

<demo src="../src/upload/__demos__/ClipboardImages.en-US.tsx"></demo>

Further reading: [FilterForm](doc:components/filter-form) · [Table](doc:components/table) · [TableColumnManager](doc:components/table-column-manager) · [Upload](doc:components/upload)

[Back to Features and scenarios](doc:showcase) · [Next: Resource scheduling →](doc:showcase/scheduling)
