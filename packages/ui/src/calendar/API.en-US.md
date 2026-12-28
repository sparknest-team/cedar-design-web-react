## API

Import `Calendar`, `CalendarProps`, `CalendarInstance`, `CalendarMode`, and `calendarProps` from `@cedar-design/ui-react/calendar`, and load `@cedar-design/ui-react/calendar/style` for component styles.

### Calendar Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled selected date. | `Date` | - |
| `defaultValue` | Initial uncontrolled date; falls back to today when omitted or invalid. | `Date` | - |
| `mode` | Controlled calendar view mode (`'month'` or `'year'`). | `CalendarMode` (`'month' \| 'year'`) | - |
| `defaultMode` | Initial uncontrolled calendar view mode. | `CalendarMode` | `'month'` |
| `modes` | Available view modes shown in the header mode switcher. | `readonly CalendarMode[]` | `['month', 'year']` |
| `allowSelect` | Enables or disables date selection via click or keyboard. | `boolean` | `true` |
| `panel` | Enables compact panel presentation. | `boolean` | `false` |
| `panelWidth` | Panel width in pixels when `panel` is `true`. | `number` | - |
| `panelTodayBtn` | Renders a footer Today button in compact `panel` mode. | `boolean` | `false` |
| `dayStartOfWeek` | First day of the week: `0` for Sunday or `1` for Monday. | `0 \| 1` | `0` |
| `isWeek` | Enables week mode with week numbers and selected-week highlighting. | `boolean` | `false` |

### Calendar Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderCell` | `(scope: { year: number; month: number; date: number }) => ReactNode` | Customizes extra content inside each date cell (`month` is `1–12`). |
| `renderHeader` | `(scope: { year: number; month: number }) => ReactNode` | Customizes the header period title (`month` is `1–12`). |

### Calendar Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(date: Date) => void` | Fires when a date is selected, receiving the selected `Date`. |
| `onChange` | `(date: Date) => void` | Fires alongside `onValueChange` when the selected date changes. |
| `onPanelChange` | `(date: Date) => void` | Fires when panel navigation or date selection changes the displayed panel period. |
| `onModeChange` | `(mode: CalendarMode) => void` | Fires when switching between `'month'` and `'year'` views. |

### Calendar Methods

`ref` (`CalendarInstance`, `HTMLDivElement`) points to the calendar root `div` element.

## Types

```ts
import {
  Calendar,
  type CalendarEmits,
  type CalendarInstance,
  type CalendarMode,
  type CalendarProps,
  type CalendarSlots,
} from '@cedar-design/ui-react'
```

```ts
export type CalendarMode = "month" | "year"
export type CalendarInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                                  | Default / condition                                                                                                    | Affected styles                                                        |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| `--c-calendar-background-color-cell-disabled`             | `var(--c-sys-color-surface-muted)`                                                                                                | `background-color`                                                     |
| `--c-calendar-background-color-cell-hover-in-range`       | `var(--c-sys-color-state-selected)`                                                                                    | `background-color`                                                     |
| `--c-calendar-background-color-cell-hover-range-boundary` | `var(--c-color-primary-light-2)`                                                                                       | `background-color`                                                     |
| `--c-calendar-background-color-cell-in-range`             | `var(--c-sys-color-state-selected)`                                                                                    | `background-color`                                                     |
| `--c-calendar-background-color-cell-range-boundary`       | `var(--c-primary-6)`                                                                                                   | `background-color`                                                     |
| `--c-calendar-background-color-circle-selected`           | `var(--c-primary-6)`                                                                                                   | `background-color`, `border`                                           |
| `--c-calendar-background-color-switch-icon`               | `var(--c-sys-color-surface-overlay)`                                                                                                  | `background-color`                                                     |
| `--c-calendar-background-color-switch-icon-hover`         | `var(--c-sys-color-fill-default)`                                                                                                | `background-color`                                                     |
| `--c-calendar-border-color`                               | `var(--c-color-neutral-3)`                                                                                             | `border`, `border-bottom`, `border-left`, `border-right`, `border-top` |
| `--c-calendar-box-shadow`                                 | `var(--c-color-primary-light-3)`                                                                                       | Component styling                                                      |
| `--c-calendar-cell-text-in-view`                          | `var(--c-sys-color-content-primary)`                                                                                                | `color`                                                                |
| `--c-calendar-cell-text-not-in-view`                      | `var(--c-sys-color-content-decorative)`                                                                                                | `color`                                                                |
| `--c-calendar-cell-text-selected`                         | `var(--c-color-white)`                                                                                                 | `color`                                                                |
| `--c-calendar-cell-today-border-color`                    | `var(--c-sys-color-action-primary)`                                                                                    | `border`                                                               |
| `--c-calendar-date-circle-border-radius`                  | `50%`                                                                                                                  | `border-radius`                                                        |
| `--c-calendar-date-circle-size`                           | `var(--c-size-7)`                                                                                                      | `height`, `width`                                                      |
| `--c-calendar-date-content-height`                        | `70px`                                                                                                                 | `height`                                                               |
| `--c-calendar-date-padding`                               | `var(--c-spacing-5)`                                                                                                   | `padding`                                                              |
| `--c-calendar-date-value-font-size`                       | `var(--c-font-size-title-1)`                                                                                           | `font-size`                                                            |
| `--c-calendar-date-value-font-weight`                     | `var(--c-sys-font-weight-medium)`                                                                                      | `font-weight`                                                          |
| `--c-calendar-header-height`                              | `var(--c-size-7)`                                                                                                      | `height`, `line-height`                                                |
| `--c-calendar-header-icon-border-radius`                  | `50%`                                                                                                                  | `border-radius`                                                        |
| `--c-calendar-header-icon-box-shadow`                     | `0 0 0 var(--c-sys-space-1) var(--c-calendar-box-shadow)`                                                              | Component styling                                                      |
| `--c-calendar-header-icon-font-size`                      | `var(--c-sys-font-size-xs)`                                                                                            | `font-size`                                                            |
| `--c-calendar-header-icon-margin`                         | `var(--c-sys-space-5)`                                                                                                 | `margin`, `margin-left`, `margin-right`                                |
| `--c-calendar-header-icon-size`                           | `var(--c-size-7)`                                                                                                      | `height`, `line-height`, `width`                                       |
| `--c-calendar-header-padding-horizontal`                  | `var(--c-sys-space-8)`                                                                                                 | `padding`                                                              |
| `--c-calendar-header-padding-vertical`                    | `var(--c-sys-space-8)`                                                                                                 | `padding`                                                              |
| `--c-calendar-header-value-font-size`                     | `var(--c-font-size-title-2)`                                                                                           | `font-size`                                                            |
| `--c-calendar-header-value-font-weight`                   | `var(--c-sys-font-weight-medium)`                                                                                      | `font-weight`                                                          |
| `--c-calendar-header-value-month-margin`                  | `var(--c-spacing-10)`                                                                                                  | `margin-left`, `margin-right`                                          |
| `--c-calendar-header-value-month-width`                   | `var(--c-size-19)`                                                                                                     | `width`                                                                |
| `--c-calendar-header-value-year-margin`                   | `var(--c-sys-space-4)`                                                                                                 | `margin-left`, `margin-right`                                          |
| `--c-calendar-header-value-year-width`                    | `var(--c-size-25)`                                                                                                     | `width`                                                                |
| `--c-calendar-mode-year-body-padding`                     | `var(--c-sys-space-5)`                                                                                                 | `padding`                                                              |
| `--c-calendar-mode-year-min-width`                        | `820px`                                                                                                                | `min-width`                                                            |
| `--c-calendar-month-cell-date-circle-size`                | `22px`                                                                                                                 | `height`, `width`                                                      |
| `--c-calendar-month-cell-date-padding`                    | `var(--c-sys-space-1)`                                                                                                 | `padding`                                                              |
| `--c-calendar-month-cell-date-value-font-size`            | `var(--c-sys-font-size-md)`                                                                                            | `font-size`                                                            |
| `--c-calendar-month-cell-font-size`                       | `var(--c-sys-font-size-xs)`                                                                                            | `font-size`                                                            |
| `--c-calendar-month-cell-week-list-item-padding`          | `var(--c-sys-space-3)`                                                                                                 | `padding`                                                              |
| `--c-calendar-month-row-height`                           | `var(--c-size-25)`                                                                                                     | `height`                                                               |
| `--c-calendar-month-title-font-size`                      | `var(--c-font-size-title-1)`                                                                                           | `font-size`                                                            |
| `--c-calendar-month-title-font-weight`                    | `var(--c-sys-font-weight-medium)`                                                                                      | `font-weight`                                                          |
| `--c-calendar-month-title-padding-horizontal`             | `var(--c-sys-space-3)`                                                                                                 | `padding`                                                              |
| `--c-calendar-month-title-padding-vertical`               | `var(--c-spacing-5)`                                                                                                   | `padding`                                                              |
| `--c-calendar-month-with-days-row-height`                 | `26px`                                                                                                                 | `height`                                                               |
| `--c-calendar-panel-background-color-cell-hover`          | `var(--c-sys-color-state-selected)`                                                                                    | `background-color`                                                     |
| `--c-calendar-panel-background-color-cell-selected`       | `var(--c-primary-6)`                                                                                                   | `background-color`                                                     |
| `--c-calendar-panel-body-padding-horizontal`              | `var(--c-sys-space-6)`                                                                                                 | `padding`                                                              |
| `--c-calendar-panel-body-padding-vertical`                | `14px`                                                                                                                 | `padding`                                                              |
| `--c-calendar-panel-cell-boundary-border-radius`          | `calc((var(--c-calendar-panel-date-cell-circle-height) + var(--c-calendar-panel-date-cell-padding-vertical) * 2) / 2)` | `border-radius`                                                        |
| `--c-calendar-panel-cell-padding-vertical`                | `var(--c-sys-space-1)`                                                                                                 | `padding`                                                              |
| `--c-calendar-panel-cell-selected-border-radius`          | `50%`                                                                                                                  | `border-radius`                                                        |
| `--c-calendar-panel-color-current-time-dot`               | `var(--c-primary-6)`                                                                                                   | `background-color`                                                     |
| `--c-calendar-panel-date-cell-circle-height`              | `var(--c-size-6)`                                                                                                      | `border-radius`, `height`, `line-height`, `min-width`                  |
| `--c-calendar-panel-date-cell-padding-vertical`           | `var(--c-sys-space-2)`                                                                                                 | `border-radius`, `padding`                                             |
| `--c-calendar-panel-date-value-font-size`                 | `var(--c-sys-font-size-md)`                                                                                            | `font-size`                                                            |
| `--c-calendar-panel-footer-height`                        | `38px`                                                                                                                 | `height`, `line-height`                                                |
| `--c-calendar-panel-header-icon-margin`                   | `var(--c-sys-space-1)`                                                                                                 | `margin-left`, `margin-right`                                          |
| `--c-calendar-panel-header-icon-size`                     | `var(--c-size-6)`                                                                                                      | `height`, `line-height`, `width`                                       |
| `--c-calendar-panel-header-padding-horizontal`            | `var(--c-sys-space-6)`                                                                                                 | `padding`                                                              |
| `--c-calendar-panel-header-padding-vertical`              | `var(--c-sys-space-4)`                                                                                                 | `padding`                                                              |
| `--c-calendar-panel-header-value-font-size`               | `var(--c-sys-font-size-md)`                                                                                            | `font-size`                                                            |
| `--c-calendar-panel-header-value-line-height`             | `var(--c-size-6)`                                                                                                      | `line-height`                                                          |
| `--c-calendar-panel-text-color-cell-hover`                | `var(--c-sys-color-content-brand)`                                                                                     | `color`                                                                |
| `--c-calendar-panel-text-color-cell-selected`             | `var(--c-color-white)`                                                                                                 | `color`                                                                |
| `--c-calendar-panel-today-dot-offset`                     | `var(--c-sys-space-1)`                                                                                                 | `margin-left`                                                          |
| `--c-calendar-panel-today-dot-size`                       | `var(--c-sys-space-2)`                                                                                                 | `height`, `width`                                                      |
| `--c-calendar-panel-week-list-item-font-weight`           | `var(--c-sys-font-weight-regular)`                                                                                     | `font-weight`                                                          |
| `--c-calendar-panel-week-list-item-height`                | `var(--c-size-8)`                                                                                                      | `height`, `line-height`                                                |
| `--c-calendar-panel-year-cell-circle-height`              | `var(--c-size-6)`                                                                                                      | `border-radius`                                                        |
| `--c-calendar-panel-year-cell-padding-vertical`           | `var(--c-sys-space-2)`                                                                                                 | `padding`                                                              |
| `--c-calendar-panel-year-date-value-border-radius`        | `var(--c-sys-space-5)`                                                                                                 | `border-radius`                                                        |
| `--c-calendar-panel-year-mode-cell-padding-vertical`      | `var(--c-sys-space-2)`                                                                                                 | `padding`                                                              |
| `--c-calendar-switch-icon`                                | `var(--c-sys-color-content-secondary)`                                                                                                | `color`                                                                |
| `--c-calendar-text-color-cell-hover-range-boundary`       | `var(--c-sys-color-content-primary)`                                                                                                | `color`                                                                |
| `--c-calendar-text-color-cell-range-boundary`             | `var(--c-color-white)`                                                                                                 | `color`                                                                |
| `--c-calendar-text-title-color`                           | `var(--c-sys-color-content-primary)`                                                                                                | `color`                                                                |
| `--c-calendar-week-list-item-padding-horizontal`          | `var(--c-sys-space-6)`                                                                                                 | `padding`                                                              |
| `--c-calendar-week-list-item-padding-vertical`            | `var(--c-sys-space-7)`                                                                                                 | `padding`                                                              |
| `--c-calendar-week-list-text-color`                       | `#7d7d7f`                                                                                                              | `color`                                                                |
| `--c-calendar-year-cell-padding-horizontal`               | `var(--c-sys-space-4)`                                                                                                 | `padding`                                                              |
| `--c-calendar-year-cell-padding-vertical`                 | `var(--c-sys-space-7)`                                                                                                 | `padding`                                                              |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-calendar-border-color: var(--c-color-neutral-3);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
