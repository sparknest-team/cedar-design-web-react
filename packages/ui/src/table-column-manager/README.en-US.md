# TableColumnManager

Import the default component and `useTableColumnManager` from `@cedar-design/ui-react/table-column-manager`. Import its `/style` entry and the Table stylesheet when using both components.

Pass initial table columns as `defaultColumns` and available choices as `columnDefinitions`. Give Table the hook's `manager.columns`, then pass `manager.managerProps` and `manager.managerRef` to TableColumnManager. Calling `manager.open()` starts a draft from the current table. Confirm applies the draft. Cancel keeps the table as it was. To insert, rename, freeze or remove columns from a header, render `manager.HeaderAction` in Table's `renderActions` and pass both `column` and `manager.columnActions(dataIndex)`.

| API | Behavior |
| --- | --- |
| value, defaultValue, onChange | Control the selected ColumnManagerItem array or provide an initial selection for standalone use. |
| inline, open, onOpenChange | Use inline for an embedded transfer panel. Use open to control drawer visibility. |
| onConfirm | Receives the resulting columns, version, items and layout. |
| options, loadOptions, remoteSearch, fallbackItem | Supply local choices, load the catalog, search, or resolve a display label for a selected item outside the catalog. The second onLoadError argument identifies catalog or search. |
| manager.state, restore, resetToDefault | Save state in application storage. Use await manager.restore(saved) to restore it or resetToDefault() to return to the defaults. |
| columnSource | search receives {keyword} and returns one page containing items. resolve receives missing dataIndex keys and returns their definitions. |
| handleColumnResize | Pass a dataIndex and pixel width to include user-resized widths in the saved state. |

Set `manager.required` on a default column to keep it selected. Persist the lightweight column state. The current columns, default registry or `createColumn` supply rendering functions when columns are rebuilt.

## Complete examples

- [Configure order columns](__demos__/ColumnManagerDemo.en-US.tsx)

Use `TableColumnManagerBindings` for the props returned by the hook and `TableColumnManagerExposed` for the manager ref. `getEditInitialValues` returns an `EditColumnState` with the column and group titles. `InsertColumnContext` identifies the anchor column and insertion side.
