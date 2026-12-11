# Transfer

Import the component and types from `@cedar-design/ui-react/transfer`. Import its stylesheet from `@cedar-design/ui-react/transfer/style`.

| Props | Behavior |
| --- | --- |
| `data` | An option array or a loader receiving the query and a context with an abort signal. A new query cancels the previous request. Handle load errors with `onLoadError`. |
| `value`, `defaultValue`, `onChange` | Each target stores a value and optional label and fixed position. A controlled value may be null. Numeric and string keys are distinct. Selected items survive changes to the remote result set. |
| `showSelected`, `showSelectAll` | Both default to true. Select all acts on every eligible match, including items outside the virtual viewport. |
| `showSearch`, `sourceFilterable`, `targetFilterable` | Enable search for both panels or individually. Override matching with `filter(query, item, side)`. Observe queries with `onSearch`. Each panel accepts its own filter placeholder and search input props. |
| `sourceTitle`, `targetTitle`, `title`, `clearText` | Set panel headings and clear-button text. An empty clearText displays an icon button with a localized accessible name. |
| `virtualScroll`, `targetDraggable` | Window large lists. With target dragging enabled, the source panel stays windowed and the target panel renders every selected row for dragging. Reordering filtered targets preserves the positions of hidden items. |
| `targetOperation`, `targetActions` | The default action removes a target. Use `"menu"` to rename, freeze, unfreeze, remove, or add a custom action. Observe renames with `onRename` and custom commands with `onTargetAction`. |
| `renderSource`, `renderTarget` | Customize a nonempty panel with its full filtered data, selected keys, and selection callback. Customize rows with `renderItem` and headings with `renderSourceTitle` or `renderTargetTitle`. |
| `renderSourceTitle` / `renderTargetTitle` | The heading callback provides `onClear` to clear every movable item in that panel, including items hidden by search. Required items, disabled items, and selected keys outside the panel data are preserved. |
| `editMode`, `openTriggerTarget` | Edit directly, on click, or on double click. The field or its icon can trigger the editor. Selection and renaming in the editor update the draft. Confirming publishes it. |
| `open`, `defaultOpen`, `onOpenChange`, `popupContainer` | Manage editor visibility and mounting. A `beforeCommit` guard can reject a change while keeping the draft available. |
| `readPretty`, `renderRead`, `emptyValues`, `emptyText` | Read mode shows target labels or keys. Customize its rendering, empty-value recognition, and fallback text. |
| `clearable`, `emptyValue` | The editor clear action accepts a configured empty value or factory. The target header clear action removes eligible targets and retains required and disabled items. |
| `disabled`, `readOnly` | Inherit the field state from a form. The panels and callbacks supplied to custom headings respect it. |

[Copyable English example](./__demos__/TransferDemo.en-US.tsx)

Call `refresh(): Promise<void>` on the component ref to reload the current source search. Refresh works while the editor is closed. Reopening the editor resets the search. Disabled and read modes skip requests. Import `TransferInstance` from the package root or `@cedar-design/ui-react/transfer`.
