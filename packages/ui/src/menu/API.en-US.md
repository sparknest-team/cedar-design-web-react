## API

Import `Menu`, `MenuOption`, `MenuProps`, and `MenuInstance` from `@cedar-design/ui-react/menu`. The stylesheet is `@cedar-design/ui-react/menu/style`.

### Menu Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `options` | Item (`type: 'item'`), group (`'group'`), or divider (`'divider'`) option records. | `MenuOptionData[]` | `[]` |
| `fieldNames` | Maps `label`, `value`, `children`, and `disabled` to custom application keys. | `MenuFieldNames` (`{ label?, value?, children?, disabled? }`) | - |
| `value` | Controlled selected option value. | `MenuValue` | - |
| `defaultValue` | Initial uncontrolled selected option value. | `MenuValue` | - |
| `submenuTrigger` | Opens nested submenus on click or pointer hover. | `'click' \| 'hover'` | `'hover'` |
| `hideOnSelect` | Closes the menu automatically when an item is selected. If a selection callback closes and reopens the menu, the new opening remains visible. | `boolean` | `true` |
| `size` | Menu size token. | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` |
| `disabled` | Disables menu interaction. | `boolean` | `false` |
| `reference` | External element or selector used as the trigger anchor. | `MenuReference` (`HTMLElement \| SVGElement \| string`) | - |
| `trigger` | Trigger interaction mode such as `'click'`, `'hover'`, or `'contextMenu'`. | `TriggerEvent \| TriggerEvent[]` | `'click'` |
| `open` | Controlled popup open state. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled popup open state. | `boolean` | `false` |
| `placement` | Popup placement relative to the reference element. | `MenuPlacement` | `'bottom'` |
| `strategy` | Positioning strategy for the floating panel. | `'absolute' \| 'fixed'` | `'absolute'` |
| `popupContainer` | Mount target for the floating panel (`false` renders inline). | `PopupContainer` (`string \| HTMLElement \| false`) | - |
| `popupClass` | Additional class names applied to the popup container. | `PopupClassValue` | - |
| `offsetX` | Horizontal coordinate offset of the popup panel. | `number \| string` | `0` |
| `offsetY` | Vertical coordinate offset of the popup panel. | `number \| string` | `0` |
| `popupMaxHeight` | Constrains maximum panel height (default limit when `true`, or an explicit pixel number); the panel scrolls when constrained. | `boolean \| number` | `true` |
| `elevation` | Controls floating panel shadow elevation. | `boolean \| number` | `true` |
| `unmountOnClose` | Unmounts popup panel contents once closed. | `boolean` | `true` |
| `closeOnClickReference` | Closes an open menu when clicking the trigger reference again. | `boolean` | `true` |
| `autoFitPopupWidth` | Matches the popup width to the reference element width. | `boolean` | `false` |
| `mouseEnterDelay` | Hover open delay in milliseconds. | `number` | `100` |
| `mouseLeaveDelay` | Hover close delay in milliseconds. | `number` | `100` |
| `cover` | Positions the popup over the reference element. | `boolean` | `false` |
| `alignPoint` | Aligns the popup to the pointer coordinates (commonly paired with `contextMenu`). | `boolean` | `false` |

### Menu Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Child element used as the menu trigger. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer; preserve the bindings returned by `scope.bindReference(...)`. |
| `optionLabel` | `(context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode` | Customizes item labels from `{ option, active, level }` (original option record, active state, and nesting level). |
| `optionIcon` | `(context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode` | Customizes item leading icons from `{ option, active, level }`. |
| `optionExtra` | `(context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode` | Customizes item trailing extra content from `{ option, active, level }`. |
| `content` | `ReactNode` | Custom menu body content (can compose standalone `MenuOption` elements). |
| `footer` | `ReactNode` | Custom menu footer content. |
| `empty` | `ReactNode` | Custom empty state displayed when no menu items are rendered. |

### Menu Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onChange` | `(value: MenuValue) => void` | Fires when the selected value updates; a selection emits `onChange` before `onSelect`. |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: MouseEvent<HTMLElement>) => void` | Fires after `onChange` when a menu option is selected, receiving the value, original option record, and mouse event. |
| `onOpenChange` | `(open: boolean) => void` | Fires when menu visibility requests an update. |
| `onOpen` | `() => void` | Fires when the popup begins opening. |
| `onOpened` | `() => void` | Fires after the popup open transition completes. |
| `onClose` | `() => void` | Fires when the popup begins closing. |
| `onClosed` | `() => void` | Fires after the popup close transition completes. |
| `onKeyEscape` | `() => void` | Fires when `Escape` is pressed while the menu is open. |

### Menu Methods

`MenuInstance` (accessed via `ref`) also exposes read-only `computedOpen` (whether the menu is currently open), `menu` (underlying `TriggerInstance | null`), and `panel` (`HTMLDivElement | null`).

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Imperatively opens the menu. |
| `close` | `() => void` | Imperatively closes the menu. |
| `resize` | `() => void` | Recomputes popup position and constrained panel height. |
| `focusReference` | `() => void` | Restores focus to the trigger reference element. |
| `setReference` | `(reference?: MenuReference) => void` | Imperatively assigns an external reference anchor. |

### MenuOption Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Identity value for the standalone menu option. | `MenuValue` | - |
| `disabled` | Disables interaction on the option. | `boolean` | `false` |
| `highlight` | Applies active highlight styling regardless of menu selection state. | `boolean` | `false` |
| `ripple` | Enables click ripple feedback on the option button. | `boolean` | `true` |
| `option` | Underlying option record forwarded to selection handlers. | `MenuOptionData` | - |
| `childrenTrigger` | Marks the option as a submenu trigger so clicking does not commit leaf selection. | `boolean` | `false` |
| `uninjectContext` | Opts out of the enclosing `Menu` selection context. | `boolean` | `false` |

### MenuOption Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `label` | `ReactNode \| ((context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode)` | Fallback label rendered when `children` is omitted. |
| `children` | `ReactNode \| ((context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode)` | Primary option label content (takes precedence over `label`). |
| `icon` | `ReactNode \| ((context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode)` | Leading icon content for the option. |
| `suffix` | `ReactNode \| ((context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode)` | Trailing content rendered at the end of the option row. |

### MenuOption Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Handles option clicks; call `event.preventDefault()` to veto enclosing `Menu` selection. |

### MenuOption Methods

`MenuOptionInstance` extends `HTMLButtonElement` and exposes read-only `root`, `isFocusing`, and `optionSelected` states alongside the methods below.

| Method | Signature | Description |
| --- | --- | --- |
| `handleClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | Runs the option click pipeline, respecting `disabled` and `event.preventDefault()`. |
| `handleSelect` | `(event: MouseEvent<HTMLButtonElement>) => void` | Commits this option directly to the enclosing `Menu` selection context. |

## Types

```ts
import {
  MenuOption,
  Menu,
  type MenuContent,
  type MenuFieldNames,
  type MenuInstance,
  type MenuOptionData,
  type MenuOptionInstance,
  type MenuOptionLabel,
  type MenuOptionProps,
  type MenuOptionSlots,
  type MenuPlacement,
  type MenuProps,
  type MenuReference,
  type MenuSize,
  type MenuSlots,
  type MenuStrategy,
  type MenuValue,
} from '@cedar-design/ui-react'
```

```ts
export type MenuPlacement = TriggerPlacement
export type MenuReference = TriggerReference
export type MenuSize = ComponentSize
export type MenuStrategy = NonNullable<TriggerProps["strategy"]>
export type MenuValue = string | number | boolean | object | undefined
export type MenuContent = ReactNode | ((context: { option: MenuOptionData; active: boolean; level: number }) => ReactNode)
export type MenuOptionLabel = MenuContent
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                          | Default / condition                              | Affected styles                            |
| ------------------------------------------------- | ------------------------------------------------ | ------------------------------------------ |
| `--c-menu-backdrop-filter`                        | `var(--c-sys-backdrop-filter-popup)`             | `backdrop-filter`                          |
| `--c-menu-background-color`                       | `var(--c-sys-color-surface-overlay)`             | `background-color`                         |
| `--c-menu-border-color`                           | `var(--c-sys-color-fill-default)`                          | `background-color`, `border`, `border-top` |
| `--c-menu-border-radius`                          | `var(--c-sys-popup-border-radius)`                      | `border-radius`                            |
| `--c-menu-border-width`                           | `var(--c-sys-popup-border-width)`                | `border`                                   |
| `--c-menu-box-shadow`                             | `var(--c-sys-popup-shadow)`                      | `box-shadow`                               |
| `--c-menu-font-size`                              | `var(--c-sys-font-size-md)`                      | `font-size`                                |
| `--c-menu-group-title-font-size`                  | `var(--c-sys-font-size-xs)`                      | `font-size`                                |
| `--c-menu-group-title-height`                     | `var(--c-size-5)`                                | `line-height`                              |
| `--c-menu-group-title-margin-top`                 | `var(--c-sys-space-4)`                           | `margin-top`                               |
| `--c-menu-group-title-padding-horizontal`         | `var(--c-sys-space-5)`                           | `padding`                                  |
| `--c-menu-group-title-text-color`                 | `var(--c-sys-color-content-tertiary)`                          | `color`                                    |
| `--c-menu-max-height`                             | `var(--c-size-50)`                               | `max-height`                               |
| `--c-menu-option-background-color`                | `transparent`                                    | `background-color`                         |
| `--c-menu-option-background-color-disabled`       | `transparent`                                    | `background-color`                         |
| `--c-menu-option-background-color-hover`          | `var(--c-sys-color-fill-subtle)`                          | `background-color`                         |
| `--c-menu-option-background-color-selected`       | `var(--c-sys-color-fill-subtle)`                          | `background-color`                         |
| `--c-menu-option-background-color-selected-hover` | `var(--c-menu-option-background-color-selected)` | `background-color`                         |
| `--c-menu-option-font-weight-selected`            | `var(--c-sys-font-weight-medium)`                | `font-weight`                              |
| `--c-menu-option-height`                          | `var(--c-size-9)`                                | `line-height`                              |
| `--c-menu-option-icon-margin-right`               | `var(--c-sys-space-4)`                           | `margin-inline-end`                        |
| `--c-menu-option-padding-horizontal`              | `var(--c-sys-space-5)`                           | `padding`                                  |
| `--c-menu-option-suffix-icon-margin-left`         | `var(--c-sys-space-5)`                           | `margin-inline-start`                      |
| `--c-menu-option-text-color`                      | `var(--c-sys-color-content-secondary)`                          | `color`                                    |
| `--c-menu-option-text-color-disabled`             | `var(--c-sys-color-content-decorative)`                          | `color`                                    |
| `--c-menu-option-text-color-hover`                | `var(--c-sys-color-content-primary)`                          | `color`                                    |
| `--c-menu-option-text-color-selected`             | `var(--c-sys-color-content-primary)`                          | `color`                                    |
| `--c-menu-padding-vertical`                       | `var(--c-sys-space-2)`                           | `margin`, `margin-top`, `padding`          |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-menu-border-color: var(--c-sys-color-fill-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Option state colors

Use `--c-menu-option-background-color-selected` for selected rows and `--c-menu-option-background-color-selected-hover` for their hover background. Disabled colors take precedence over selected, hover and focus styles.
