Business records typically store foreign-key IDs while the UI must both resolve human-readable labels for initial IDs and query remote candidates on demand without letting slow stale responses overwrite newer queries.

## 1. Resolve Stored IDs and Inject Read-Mode Person Actions

Starting from stored person IDs, `PeopleSelect` resolves display labels, filters directory candidates, and exposes contextual contact actions in `readPretty` mode:

<demo src="../src/people-select/__demos__/ReviewContactActions.en-US.tsx"></demo>

## 2. Remote Candidate Search with Debounce and Cancellation

Type a search query to inspect inline loading feedback and remote candidate updates (stale requests receive `AbortSignal` cancellation automatically on rapid typing, close, or unmount):

<demo src="../src/select/__demos__/SelectRemoteResults.en-US.tsx"></demo>

## Async Selection Verification Matrix

| Scenario | Expected guarantee |
| --- | --- |
| Initial value holds only an ID | Selected label resolves without requiring the user to open the dropdown first |
| Rapid consecutive queries | Out-of-order responses from earlier queries never overwrite the latest search |
| `readOnly` or `readPretty` state | Redundant candidate list fetches are suppressed |
| Shared data source across fields | Shared option caches stay decoupled from each field's independent selection |

## 3. Share an Async Option Source Across Multiple Fields

Reload a shared async option source and observe how multiple `Select` fields reuse loaded options while preserving independent values:

<demo src="../src/select/__demos__/SelectSharedSource.en-US.tsx"></demo>

## 4. Async Form Validation Race Protection

Trigger multiple overlapping async field validations out of order and verify that late responses from superseded edits never overwrite the latest validation state:

<demo src="../src/form/__demos__/FormAsyncRace.en-US.tsx"></demo>

Further reading: [PeopleSelect](doc:components/people-select) · [Select](doc:components/select) · [AutoComplete](doc:components/auto-complete)

[Back to Features and scenarios](doc:showcase) · [Next: Loading and waiting →](doc:showcase/loading)
