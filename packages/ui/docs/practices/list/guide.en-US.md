# Query list

## When to use

Use a query list when operators filter large ledgers with `FilterForm`, run bulk actions on selected rows, customize visible columns, export filtered CSV records, and edit items in a context `Drawer`.

## Best practices

- Separate actions targeting **selected rows** (show selected count) from actions targeting **all filtered results** (such as CSV export).
- Resetting filters should return pagination to page 1 and clear stale cross-filter selections.

## Implementation boundaries

Standalone React TSX component built exclusively with `@cedar-design/ui-react`.
