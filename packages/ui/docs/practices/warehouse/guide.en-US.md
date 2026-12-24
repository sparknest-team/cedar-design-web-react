# Warehouse and asset flow

## When to use

Use a warehouse and asset flow page to monitor spare-part inventory against safety thresholds, create cross-station transfer orders with packing attachments, and confirm inbound receipts.

## Recommended components

- **Inventory KPIs**: `Grid` + `Card` + `Statistic`
- **Stock and transfer ledgers**: `Tabs` + `Table` + `Tag`
- **Transfer order modal**: `Dialog` + `Form` + `Upload`

## Implementation boundaries

Standalone React TSX component built exclusively with `@cedar-design/ui-react`. Connect stock deduction and receipt confirmation to your WMS API.
