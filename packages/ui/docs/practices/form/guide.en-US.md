# Multi-step project form

## When to use

Use a multi-step form when a project request needs draft recovery, owner and schedule assignment (`PeopleSelect`, `DateRange`), and a final budget review before submission.

## Best practices

- Validate required fields and domain rules before advancing to the next step.
- Support explicit draft saving and draft recovery across refreshes, and keep inputs intact for in-place retry if submission fails.

## Implementation boundaries

Standalone React TSX component built exclusively with `@cedar-design/ui-react`.
