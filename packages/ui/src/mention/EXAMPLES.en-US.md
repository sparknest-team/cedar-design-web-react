Text input with mention suggestions supplied by the application.

## Basic examples

### Basic usage

Mention people or topics inline when composing posts, chat messages, or comments.

<demo src="./__demos__/PlainTeamMention.en-US.tsx"></demo>

### Atomic mentions and display fallback

With `atomic`, selected mentions are edited and deleted as indivisible units. The controlled `value` stores identity as `@[encoded ID]`. Supply unresolved names synchronously through `fallbackOption`; the component does not fetch display data on its own. Atomic values support strings, finite numbers, and booleans with their types preserved; object values are unsupported. Literal `@[` and backslashes are escaped. `atomic` is off by default, so existing plain text is not automatically reinterpreted.

For example, string ID `shuai.meng` is stored as `@[shuai.meng]`; numeric `0` is `@[!n:0]`, distinct from string `@[0]`. A non-`@` prefix is encoded as well: a `##` mention of `topic` is `@[%23%23|topic]`. Labels resolve from current `options`, then `fallbackOption`, then the component's selected-item cache, and finally the original value. The per-instance cache is shared between editing and `readPretty` presentations, and entries are removed when mentions are deleted. Applications must still supply names for unresolved initial values and own data requests and persistent storage.

Local candidates are matched case-insensitively against both `value` and `label`. For example, typing `@xiaoming` or `@Alex` matches the same candidate; choosing it displays `@Alex` and stores `@[xiaoming]`. In atomic mode, when there are no candidates, pressing Enter also creates a mention if `fallbackOption` returns an object for the typed ID. Unconfirmed text is not converted. Remote loaders receive the query and their results are not filtered again locally. During requests, both the input and suggestion dropdown show loading feedback, and stale responses cannot overwrite the latest results.

<demo src="./__demos__/MentionDemo.en-US.tsx"></demo>

After confirming a mention, a trailing space is added unless whitespace already follows; the space is part of the saved `value`. Mention text uses the primary brand foreground color without a background fill.

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

## Data and options

### Filtering and async search

With a local array, typing a query matches either a display label or an ID. The async example passes the query to an application loader and shows loading feedback in the dropdown; changing the query rapidly keeps only the latest result. Real loaders can forward `signal` directly to `fetch`.

<demo src="./__demos__/SearchMentionCandidates.en-US.tsx"></demo>

Disabled or read-only fields pause requests. Failed requests pass the original error to `onLoadError`, and stale requests cannot replace newer results. Calling `refresh()` on the component ref retries the current query even while the editor is closed.

### Async search and read-pretty display

Search with `@` and select a person, then switch to `readPretty` mode. The resolved display name remains visible in read-pretty presentation and when returning to editing, while `value` retains the underlying ID. This example uses a mock async loader for candidates and `fallbackOption` for the initial ID.

<demo src="./__demos__/ReadAsyncMentions.en-US.tsx"></demo>

### Restore saved values asynchronously

This example simulates saving `value` in memory, remounts the component, and loads display names asynchronously. Raw IDs appear while loading; once data arrives, synchronous `fallbackOption` resolves the names without mutating the saved `value`. Applications own persistence and fetching display data by ID.

<demo src="./__demos__/RestoreMentionLabels.en-US.tsx"></demo>

## Customization and slots

### Prefix

Configure `prefix` to customize the characters that trigger mention suggestions. Defaults to `'@'` and accepts a single string or an array of prefixes.

<demo src="./__demos__/MentionWithPrefixes.en-US.tsx"></demo>

## Lifecycle and edge cases

### Mirror Lifecycle

<demo src="./__demos__/MentionMirrorLayout.en-US.tsx"></demo>

After unmounting Mention, stale input or popup callbacks and `focus()` / `blur()` calls become no-ops; layout changes remeasure the caret mirror position. Disabled fields ignore input and `focus()` while active instances still allow `blur()`.

## Loading and waiting

### Controlled loading

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `loading` | Explicit business loading state | `boolean` | `false` |

Set `loading` explicitly to display waiting feedback. Ordinary event callback return values do not drive loading, while `beforeCommit` guards manage their own pending state according to contract.

<demo src="./__demos__/MentionManualLoading.en-US.tsx"></demo>
