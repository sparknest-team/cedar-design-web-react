# Cascader

[API reference](./API.en-US.md)

Import the default component from `@cedar-design/ui-react/cascader` and the stylesheet from `@cedar-design/ui-react/cascader/style`. For a persistent menu, render `CascaderPanel` directly. It is also available as `Cascader.CascaderPanel`.

## Selection and search

| Props | Behavior |
| --- | --- |
| `value`, `defaultValue` | Single selection starts with an empty string, a single path with undefined, and multiple selection with an empty array. Passing value gives the parent control over the selection. |
| `pathMode`, `multiple` | Path mode returns the keys from the root to the chosen option. For example, selecting Shanghai returns the keys for East China and Shanghai. Multiple path selection returns an array of paths. |
| `checkStrictly` | Select branches independently. By default, checking a branch in multiple mode selects its eligible descendant leaves. |
| `virtualListProps` | Window each menu column independently, for example with `{ height: 144, estimatedSize: 36, buffer: 1 }`. Arrow-key navigation scrolls the destination into view and moves focus to it. |
| `options`, `fieldNames`, `loadMore` | Supply nested options and optionally map their fields. loadMore receives the original option and a callback for its children. The field also accepts an options loader that receives the query and a context with an abort signal. |
| `filterable`, `inputValue`, `searchDelay` | Multiple selection enables search by default. Control the query with inputValue and observe edits with onInputValueChange. The default search delay is 500 milliseconds. |
| `onValueChange`, `onChange` | Receive the full next value. Direct editing publishes selections immediately and closes the menu after a single selection. |
| `editMode`, `needConfirm`, `beforeCommit` | Edit directly by default, or open an editor on click or double click. Multiple selection in the editor requires confirmation by default. A commit guard can reject a change. |
| `size`, `variant`, `hint`, `line` | Configure the direct field’s size, variant, floating hint, and underline. It inherits input-group sizing and variant. The floating hint is opt-in. A visible Form.Item label takes precedence. |
| `error`, `loadingMode`, `textAlign` | The field inherits form validation errors. Set the loading indicator, text alignment, or custom colors using textColor, focusColor, and blurColor. |

## Refs and exports

The field ref exposes focus, blur, and refresh. The panel ref points to its root div. Both the package root and the component entry export cascaderProps and cascaderPanelProps along with the React prop and instance types.

[Copyable delivery area example](./__demos__/CascaderDemo.en-US.tsx)

Opening the editor displays the column containing the selected leaf. Browsing another branch preserves the committed value. If an option gains children, the field uses `fallbackOption` to display its previously selected path. Enable `checkStrictly` to allow parent nodes as selections.

## Asynchronous options

A committed path can arrive before its options. Loading the device tree resolves its labels using the custom field names. For lazy branches, call `done(children)` to add children or `done()` to allow another request. Replacing the options invalidates callbacks from the previous tree.

[Load a device tree](./__demos__/async-devices.en-US.tsx)

[Lazy loading, retries and stale callbacks](./__demos__/load-more.en-US.tsx)

Use `renderOption` on a field or standalone panel to customize a row. It receives the normalized option with its raw record and full path. Search results use the formatted path by default. Set `searchOptionOnlyLabel` to show the same custom content in search results. A custom button inside a search result can open details while preserving the current selection. Click the result text or its checkbox to select the option.

[Open a cascader menu from a custom button](./__demos__/CascaderInlineMenu.en-US.tsx)

## Search with an input method

The search value and remote request are published after composition ends. [View the complete example](./__demos__/SearchComposition.en-US.tsx)
