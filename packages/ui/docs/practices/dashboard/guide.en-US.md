# Operations dashboard

## When to use

Use an operations dashboard when supervisors review regional KPIs, status breakdowns, and high-priority shift tasks under one shared scope switcher.

## Best practices

- Drive KPI cards (`Statistic`), composition bars (`ProgressGroup`), and pending queues (`List`) from the same top-level scope (`RadioGroup`).
- Keep the first screen focused on triage; push multi-field editing into list drawers or dedicated forms.

## Implementation boundaries

Standalone React TSX component built exclusively with `@cedar-design/ui-react`.
