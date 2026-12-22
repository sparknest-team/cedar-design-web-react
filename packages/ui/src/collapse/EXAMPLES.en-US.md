Expandable and collapsible content panels for organizing grouped sections, managed via controlled `value` / `onValueChange` or uncontrolled `defaultValue`.

## Basic examples

### Basic usage

Group complex sections into collapsible panels; multiple panels can be expanded at the same time by default.

<demo src="./__demos__/CollapseDemo.en-US.tsx"></demo>

## Appearance and states

### Disabled

Set `disabled` on individual items to prevent pointer and keyboard toggling.

<demo src="./__demos__/Disabled.en-US.tsx"></demo>

## Layout and arrangement

### Nested

Nest a child `Collapse` inside a panel body to structure multi-level disclosures.

<demo src="./__demos__/Nested.en-US.tsx"></demo>

### Offset

Enable `offset` to add vertical spacing around expanded panels.

<demo src="./__demos__/Offset.en-US.tsx"></demo>

### Icon Position

Set `expandIconPosition` (`left` or `right`, representing physical sides) and `showExpandIcon` to adjust indicator placement and visibility while headers and content inherit the nearest reading direction.

<demo src="./__demos__/IconPosition.en-US.tsx"></demo>

## Content and presentation

### Accordion

Enable `accordion` so at most one panel stays open at a time; the value model remains an array containing at most one item name.

<demo src="./__demos__/Accordion.en-US.tsx"></demo>

### Borders and dividers

Compare outer borders (`bordered`) and inter-panel separators (`divider`) across collapsed and expanded states.

<demo src="./__demos__/Borders.en-US.tsx"></demo>

### Extra

Render supplementary actions or metadata via `extra` outside the header button so interacting with it does not toggle expansion.

<demo src="./__demos__/Extra.en-US.tsx"></demo>

### Expand Icon

Customize the indicator graphic based on `expanded`, `disabled`, and `position`; a parent expand-icon renderer is inherited by items without an item-level override.

<demo src="./__demos__/ExpandIcon.en-US.tsx"></demo>

### Destroy

Enable `destroyOnHide` to unmount a panel's content from the DOM once its closing transition completes.

<demo src="./__demos__/DestroyOnHide.en-US.tsx"></demo>

## Customization and slots

### Custom

Combine borderless mode with custom classes or inline styles to create tailored panel surfaces.

<demo src="./__demos__/CustomStyle.en-US.tsx"></demo>

## Interaction and control

### Toggle All

Call `toggleAll` on the component ref to invert, expand all, or collapse all panels, with optional `skipDisabled` handling (no-op in accordion mode).

<demo src="./__demos__/ToggleAll.en-US.tsx"></demo>
