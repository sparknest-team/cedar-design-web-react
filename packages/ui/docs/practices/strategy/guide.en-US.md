# Category tree and policy config

## When to use

Use a resizable left-tree / right-table configuration page when operational policies, protection thresholds, or pricing rules are scoped to a hierarchy of regions, station clusters, or device models.

## Recommended components

- **Resizable master-detail container**: `Split` + `Tree`
- **Scoped policy table**: `Section` + `Table` + `Switch`
- **Threshold editor**: `Drawer` + `Form`

## Implementation boundaries

Standalone React TSX component built exclusively with `@cedar-design/ui-react`.
