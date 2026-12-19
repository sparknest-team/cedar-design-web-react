# TreeSelect

[API reference](./API.en-US.md)

The horizontal arrow keys follow the reading direction of the focused control. In a portal with no explicit DOM direction, they follow ConfigProvider. In RTL, Left expands a branch or enters its first child, and Right collapses it or returns to its parent.

Import the component from `@cedar-design/ui-react/tree-select` and its styles from `@cedar-design/ui-react/tree-select/style`.

Pass hierarchical options through `data`. Set `selectable="leaf"` to allow only leaf nodes. With `filterable`, type a depot name, navigate with the arrow keys and press Enter to select. The example uses `labelInValue` to receive both the depot identifier and its label.

Set `editMode="click"` or `"dblclick"` to edit in a dialog. With `needConfirm`, confirming updates the field and Escape discards the draft.

In multiple selection, a positive `maxTagCount` limits the visible tags. The field displays the remaining count as `+N`. Removing a visible tag reveals the next selected item.

The field inherits `size` and `status` from the form. Set `border={false}` for the standard field style. Set `loading` with `loadingMode="line"` to show progress along the field line.

Use `onValueChange` to update a controlled selection. When you also supply `onChange`, both callbacks receive the same value in that order. Canceling a draft that requires confirmation skips both callbacks.

Use `prefix` and `suffix` for field content, `renderLabel` for each selected depot, or `renderSelected` for the entire selection. `renderArrowIcon` receives the input focus and panel state. An open searchable panel shows `renderSearchIcon`. Spread the `buttonProps` from `renderClearIcon` onto a custom clear button. Use `loadingIcon` for the field and `renderLoader` for the panel.

## Dropdown panel

`renderTreeLabel(node, status)` and `renderTreeExtra(node, status)` receive the original node and its selection, check, expansion and loading states. Returning `null` from the label renderer displays the mapped node label. Hover an enabled row and press Enter to select it.

Use `header` and `footer` for panel content. Both are hidden for empty data and searches without matches unless enabled separately with `showHeaderOnEmpty` and `showFooterOnEmpty`. Use `empty` for empty results and `renderLoader` for loading content. Set `dropdownClassName` and `dropdownStyle` to style the panel, or `scrollbar={false}` for native scrolling.

## Trigger

Set `openTriggerTarget="icon"` to open the panel by clicking the arrow. The input still supports typing and opens with Enter or either vertical arrow key. To replace the default field with a custom reference, spread the `triggerProps` supplied by `renderTrigger` onto a focusable button. Instance focus, form labels and keyboard navigation then target that button. The callback receives the current display label in `text`.

The component-level `triggerProps` configures placement, width, dismissal and `unmountOnClose`. Pass `popupContainer` directly to TreeSelect.

## Complete examples

- [Select a delivery depot](__demos__/TreeSelectDemo.en-US.tsx)
- [Custom warehouse picker trigger](__demos__/TreeSelectTriggerDemo.en-US.tsx)

Use `dropdownClassName` to scope a theme to the panel.

| CSS variable | Effect |
| --- | --- |
| `--c-tree-select-popup-padding-left`, `--c-tree-select-popup-padding-right` | Inline start and end padding of the tree list, following the reading direction |
| `--c-tree-select-popup-padding-vertical` | Vertical panel padding, applied on the list side of a header or footer |
| `--c-tree-select-option-border-radius` | Corner radius of each row |
| `--c-tree-select-option-active-background-color` | Hover and keyboard focus background of an enabled, unselected row |
| `--c-tree-select-highlight-font-weight` | Font weight of custom label text with the `.c-tree-select-highlight` class |

## Searching with an input method

IME composition stays in the search field until the candidate is confirmed. TreeSelect then calls `onInputValueChange` and `onSearch`. Enter remains available to the input method during composition. [Find a terminal by city](__demos__/TerminalSearch.en-US.tsx)
