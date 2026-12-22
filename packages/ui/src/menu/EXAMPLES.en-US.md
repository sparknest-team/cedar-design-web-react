Offer contextual commands from a trigger or context menu. Use Select for form values and Cascader for hierarchical data selection.

## Basic examples

### Basic usage

Pass the trigger element as `children` and define commands through `options`. While open, the menu adds the `c-menu-open` class to its trigger element.

`size` controls option line height and font size, with `md` using the default theme; `elevation={true}` applies the default menu shadow, `false` removes it, and a number selects the corresponding global elevation level.

<demo src="./__demos__/MenuDemo.en-US.tsx"></demo>

## Appearance and states

### Disabled

Set `disabled` on Menu to prevent opening, or mark individual items with `disabled` in `options`.

<demo src="./__demos__/DisabledMenuActions.en-US.tsx"></demo>

## Options and hierarchy

### Groups, submenus and option content

Compare flat groups, nested submenus, and customized option content. Expand submenus or select commands to inspect their hierarchy; controlled selection and external positioning are configured independently.

<details>
<summary>Configuration notes and constraints</summary>

#### Option groups

Group headings align with option text and use a 20px line height with 4px vertical padding (28px total); subsequent groups add an 8px top gap while the first group has none.

Use `{ type: 'group', children }` inside `options` without extra wrapper components.

#### Multilevel submenus

Plain options with `children` automatically become submenus. Every submenu level shares `submenuTrigger`, which defaults to `'hover'`; setting `'click'` applies uniformly across all levels so mixed expansion modes never occur in one tree.

#### Custom option content

Each option's `label`, `icon`, and `extra` accept text, a `ReactNode`, or a render function receiving `{ option, active, level }`. To customize rendering across all options, use the `optionLabel`, `optionIcon`, and `optionExtra` render props.

`active` indicates only whether that option itself matches the menu's active value. When a child item is selected, ancestor branches keep `active: false`; descendant selection and open path styling remain internal. Use `modelValue` / `defaultValue` for selection and `open` / `defaultOpen` for visibility on the root Menu. On `MenuOption`, `highlight` adds visual emphasis without changing the selected value.

</details>

<demo src="./__demos__/FileActionGroups.en-US.tsx"></demo>

### Active Rendering

Compare per-option render functions, `optionLabel` / `optionExtra` render props, and declarative `MenuOption` items. Parent branches can display selected-path styling while `active` stays `false`, and `highlight` emphasizes an item without changing the selected value.

<demo src="./__demos__/RenderActiveMenuChoice.en-US.tsx"></demo>

### Option values

Give each command a stable, unique `value` when adding, removing, or reordering options. Numeric `0`, string `'0'`, and boolean `false` are distinct option values.

## Triggers and positioning

### Context Menu

Open a context menu on right-click within a target area by setting both `trigger="contextMenu"` and `alignPoint`. The popup stays anchored to the pointer coordinates of that activation until the next right-click.

<demo src="./__demos__/ContextFileActions.en-US.tsx"></demo>

### With SplitButton

SplitButton pairs a primary button with a dropdown command menu and composes `MenuOption` items for secondary actions. See [SplitButton](/en/components/split-button/) for full usage.

### Trigger

Configure `trigger` on the root menu with `'click'`, `'hover'`, `'focus'`, `'contextMenu'`, or an array of triggers.

<demo src="./__demos__/ChooseMenuTrigger.en-US.tsx"></demo>

### Placement

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Submenus expand in reading order; horizontal keys for entering and leaving submenus follow the current direction, while Up/Down and Home/End preserve order and skip disabled options. Externally portaled menus inherit the source direction, and direction changes do not alter selection.

Use `placement` to choose the preferred popup side relative to the trigger. Automatic fitting may flip and constrain the final position when viewport space is limited.

<demo src="./__demos__/PlaceFileMenu.en-US.tsx"></demo>

### Positioning

The root menu and every submenu level share `strategy`, defaulting to `absolute` with `fixed` available. Switching strategies preserves the active value and does not close the menu. `popupContainer` controls the mount target independently; `fixed` does not escape transformed containing-block ancestors.

<demo src="./__demos__/FixedFileMenu.en-US.tsx"></demo>

### Popup Height

Use `popupMaxHeight` to keep the default height cap, set a pixel limit, or pass `false` for unlimited height.

<demo src="./__demos__/NestedMenuHeight.en-US.tsx"></demo>

### Switching triggers

Clicking another hover-open sibling trigger closes the previous menu. Clicking inside a submenu keeps its parent menu open.

## State and content customization

### Selection

Manage the active value with `modelValue` and `onModelValueChange`, or initialize uncontrolled state with `defaultValue`. Activating a command invokes `onModelValueChange` before `onSelect(value, option, event)`; `onSelect` represents command activation rather than a form value change.

<demo src="./__demos__/SelectedFileFormat.en-US.tsx"></demo>

### Controlled

Control popup visibility explicitly with `open` and `onOpenChange`.

<demo src="./__demos__/ControlledFileMenu.en-US.tsx"></demo>

### Footer

Render custom actions or status notes at the bottom of the menu via `footer`, and inspect open state through the component `ref` when needed.

<demo src="./__demos__/FileMenuFooter.en-US.tsx"></demo>
