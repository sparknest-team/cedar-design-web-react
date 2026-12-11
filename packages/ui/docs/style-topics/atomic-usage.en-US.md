## Rows, spacing and text truncation

Import `@cedar-design/ui-react/style`, then use `c-fill-1` for a row background and `c-text-1` and `c-text-2` for the title and status. Use `--c-sys-space-4` for the gap within the row.

Put a long title in a flexible item when the container can become narrow. Combine `min-width: 0` with `white-space: nowrap`, `overflow: hidden` and `text-overflow: ellipsis` to show an ellipsis while the status keeps its width.
