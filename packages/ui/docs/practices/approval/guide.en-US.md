# Approvals and workflows

## When to use

Use a master-detail approval workspace when reviewers process a queue of tariff, permission, or spare-part requests side by side with workflow steps, structured request summaries, and mandatory rejection reasons.

## Recommended components

- **Queue tabs and master-detail pane**: `Tabs` + `Split` + `List`
- **Workflow steps and fields**: `Steps` + `Descriptions`
- **Decision controls**: `Textarea` + `Button`

## Implementation boundaries

Standalone React TSX component built exclusively with `@cedar-design/ui-react`. Connect decision actions to your BPM or approval service.
