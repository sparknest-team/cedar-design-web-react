`options` accepts an array or a loader. Each component owns loading, cancellation, and stale-result isolation. `fallbackOption` synchronously reads independent display data; update state after a business request to refresh the label and avatar. Avatars come from `avatar`. Optional phone/chat buttons provide consistent presentation while all actions remain application functions.

## Basic examples

### Single and multiple selection

Single selection uses `string | null`. Set `multiple` for an ordered `string[]`; omitted `defaultValue` and clearing default to `[]` in multiple mode. `emptyValue` may override clearing (including `null`). Each selected person retains its name across remote searches. Use `fallbackOption(id)` for missing identities; `label` is a single-selection fallback.

<demo src="./__demos__/ChooseReviewers.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

## Async data

### Load candidates through options

Pass a typed loader to `options={findPeople}`. This example simulates a request without a backend; type to search while loading is managed by the component.

<demo src="./__demos__/LoadDirectoryPeople.en-US.tsx"></demo>

## Business composition

### Complete example

Simulate an outage and try calling. Turn the outage off and retry the same action.

<demo src="./__demos__/ReviewContactActions.en-US.tsx"></demo>
