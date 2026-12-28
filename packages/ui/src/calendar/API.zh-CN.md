## API

通过 `@cedar-design/ui-react/calendar` 导入 `Calendar`、`CalendarProps`、`CalendarInstance`、`CalendarMode` 和 `calendarProps`，并加载 `@cedar-design/ui-react/calendar/style` 使用组件样式。

### Calendar Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控当前选中日期。 | `Date` | - |
| `defaultValue` | 非受控初始选中日期；未提供或无效时默认取当天。 | `Date` | - |
| `mode` | 受控日历视图模式（月视图或年视图）。 | `CalendarMode`（`'month' \| 'year'`） | - |
| `defaultMode` | 非受控初始视图模式。 | `CalendarMode` | `'month'` |
| `modes` | 头部切换器中允许切换的视图模式列表。 | `readonly CalendarMode[]` | `['month', 'year']` |
| `allowSelect` | 是否允许点击或按键选择日期。 | `boolean` | `true` |
| `panel` | 是否使用紧凑面板布局模式。 | `boolean` | `false` |
| `panelWidth` | 紧凑面板模式（`panel={true}`）下的面板像素宽度。 | `number` | - |
| `panelTodayBtn` | 紧凑面板模式下是否在底部显示“今天”快捷按钮。 | `boolean` | `false` |
| `dayStartOfWeek` | 一周起始日；`0` 表示周日，`1` 表示周一。 | `0 \| 1` | `0` |
| `isWeek` | 是否启用周模式（展示周序号列并高亮当前选中周）。 | `boolean` | `false` |

### Calendar Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderCell` | `(scope: { year: number; month: number; date: number }) => ReactNode` | 自定义日历日期单元格附加内容，`month` 为 `1–12`。 |
| `renderHeader` | `(scope: { year: number; month: number }) => ReactNode` | 自定义日历头部当前年月标题展示内容，`month` 为 `1–12`。 |

### Calendar Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(date: Date) => void` | 选择新日期时触发，返回选中的 `Date` 实例。 |
| `onChange` | `(date: Date) => void` | 选择新日期时触发，与 `onValueChange` 同步通知选值更新。 |
| `onPanelChange` | `(date: Date) => void` | 翻页导航或选中日期引起当前展示面板时间变化时触发。 |
| `onModeChange` | `(mode: CalendarMode) => void` | 在月视图（`'month'`）与年视图（`'year'`）之间切换时触发。 |

### Calendar Methods

`ref`（类型 `CalendarInstance`，即 `HTMLDivElement`）指向日历根 `div` 元素。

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

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-calendar-background-color-cell-disabled` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-calendar-background-color-cell-hover-in-range` | `var(--c-sys-color-state-selected)` | `background-color` |
| `--c-calendar-background-color-cell-hover-range-boundary` | `var(--c-color-primary-light-2)` | `background-color` |
| `--c-calendar-background-color-cell-in-range` | `var(--c-sys-color-state-selected)` | `background-color` |
| `--c-calendar-background-color-cell-range-boundary` | `var(--c-primary-6)` | `background-color` |
| `--c-calendar-background-color-circle-selected` | `var(--c-primary-6)` | `background-color`, `border` |
| `--c-calendar-background-color-switch-icon` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-calendar-background-color-switch-icon-hover` | `var(--c-sys-color-fill-default)` | `background-color` |
| `--c-calendar-border-color` | `var(--c-color-neutral-3)` | `border`, `border-bottom`, `border-left`, `border-right`, `border-top` |
| `--c-calendar-box-shadow` | `var(--c-color-primary-light-3)` | 组件样式 |
| `--c-calendar-cell-text-in-view` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-calendar-cell-text-not-in-view` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-calendar-cell-text-selected` | `var(--c-color-white)` | `color` |
| `--c-calendar-cell-today-border-color` | `var(--c-sys-color-action-primary)` | `border` |
| `--c-calendar-date-circle-border-radius` | `50%` | `border-radius` |
| `--c-calendar-date-circle-size` | `var(--c-size-7)` | `height`, `width` |
| `--c-calendar-date-content-height` | `70px` | `height` |
| `--c-calendar-date-padding` | `var(--c-spacing-5)` | `padding` |
| `--c-calendar-date-value-font-size` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-calendar-date-value-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-calendar-header-height` | `var(--c-size-7)` | `height`, `line-height` |
| `--c-calendar-header-icon-border-radius` | `50%` | `border-radius` |
| `--c-calendar-header-icon-box-shadow` | `0 0 0 var(--c-sys-space-1) var(--c-calendar-box-shadow)` | 组件样式 |
| `--c-calendar-header-icon-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-calendar-header-icon-margin` | `var(--c-sys-space-5)` | `margin`, `margin-left`, `margin-right` |
| `--c-calendar-header-icon-size` | `var(--c-size-7)` | `height`, `line-height`, `width` |
| `--c-calendar-header-padding-horizontal` | `var(--c-sys-space-8)` | `padding` |
| `--c-calendar-header-padding-vertical` | `var(--c-sys-space-8)` | `padding` |
| `--c-calendar-header-value-font-size` | `var(--c-font-size-title-2)` | `font-size` |
| `--c-calendar-header-value-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-calendar-header-value-month-margin` | `var(--c-spacing-10)` | `margin-left`, `margin-right` |
| `--c-calendar-header-value-month-width` | `var(--c-size-19)` | `width` |
| `--c-calendar-header-value-year-margin` | `var(--c-sys-space-4)` | `margin-left`, `margin-right` |
| `--c-calendar-header-value-year-width` | `var(--c-size-25)` | `width` |
| `--c-calendar-mode-year-body-padding` | `var(--c-sys-space-5)` | `padding` |
| `--c-calendar-mode-year-min-width` | `820px` | `min-width` |
| `--c-calendar-month-cell-date-circle-size` | `22px` | `height`, `width` |
| `--c-calendar-month-cell-date-padding` | `var(--c-sys-space-1)` | `padding` |
| `--c-calendar-month-cell-date-value-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-calendar-month-cell-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-calendar-month-cell-week-list-item-padding` | `var(--c-sys-space-3)` | `padding` |
| `--c-calendar-month-row-height` | `var(--c-size-25)` | `height` |
| `--c-calendar-month-title-font-size` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-calendar-month-title-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-calendar-month-title-padding-horizontal` | `var(--c-sys-space-3)` | `padding` |
| `--c-calendar-month-title-padding-vertical` | `var(--c-spacing-5)` | `padding` |
| `--c-calendar-month-with-days-row-height` | `26px` | `height` |
| `--c-calendar-panel-background-color-cell-hover` | `var(--c-sys-color-state-selected)` | `background-color` |
| `--c-calendar-panel-background-color-cell-selected` | `var(--c-primary-6)` | `background-color` |
| `--c-calendar-panel-body-padding-horizontal` | `var(--c-sys-space-6)` | `padding` |
| `--c-calendar-panel-body-padding-vertical` | `14px` | `padding` |
| `--c-calendar-panel-cell-boundary-border-radius` | `calc((var(--c-calendar-panel-date-cell-circle-height) + var(--c-calendar-panel-date-cell-padding-vertical) * 2) / 2)` | `border-radius` |
| `--c-calendar-panel-cell-padding-vertical` | `var(--c-sys-space-1)` | `padding` |
| `--c-calendar-panel-cell-selected-border-radius` | `50%` | `border-radius` |
| `--c-calendar-panel-color-current-time-dot` | `var(--c-primary-6)` | `background-color` |
| `--c-calendar-panel-date-cell-circle-height` | `var(--c-size-6)` | `border-radius`, `height`, `line-height`, `min-width` |
| `--c-calendar-panel-date-cell-padding-vertical` | `var(--c-sys-space-2)` | `border-radius`, `padding` |
| `--c-calendar-panel-date-value-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-calendar-panel-footer-height` | `38px` | `height`, `line-height` |
| `--c-calendar-panel-header-icon-margin` | `var(--c-sys-space-1)` | `margin-left`, `margin-right` |
| `--c-calendar-panel-header-icon-size` | `var(--c-size-6)` | `height`, `line-height`, `width` |
| `--c-calendar-panel-header-padding-horizontal` | `var(--c-sys-space-6)` | `padding` |
| `--c-calendar-panel-header-padding-vertical` | `var(--c-sys-space-4)` | `padding` |
| `--c-calendar-panel-header-value-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-calendar-panel-header-value-line-height` | `var(--c-size-6)` | `line-height` |
| `--c-calendar-panel-text-color-cell-hover` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-calendar-panel-text-color-cell-selected` | `var(--c-color-white)` | `color` |
| `--c-calendar-panel-today-dot-offset` | `var(--c-sys-space-1)` | `margin-left` |
| `--c-calendar-panel-today-dot-size` | `var(--c-sys-space-2)` | `height`, `width` |
| `--c-calendar-panel-week-list-item-font-weight` | `var(--c-sys-font-weight-regular)` | `font-weight` |
| `--c-calendar-panel-week-list-item-height` | `var(--c-size-8)` | `height`, `line-height` |
| `--c-calendar-panel-year-cell-circle-height` | `var(--c-size-6)` | `border-radius` |
| `--c-calendar-panel-year-cell-padding-vertical` | `var(--c-sys-space-2)` | `padding` |
| `--c-calendar-panel-year-date-value-border-radius` | `var(--c-sys-space-5)` | `border-radius` |
| `--c-calendar-panel-year-mode-cell-padding-vertical` | `var(--c-sys-space-2)` | `padding` |
| `--c-calendar-switch-icon` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-calendar-text-color-cell-hover-range-boundary` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-calendar-text-color-cell-range-boundary` | `var(--c-color-white)` | `color` |
| `--c-calendar-text-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-calendar-week-list-item-padding-horizontal` | `var(--c-sys-space-6)` | `padding` |
| `--c-calendar-week-list-item-padding-vertical` | `var(--c-sys-space-7)` | `padding` |
| `--c-calendar-week-list-text-color` | `#7d7d7f` | `color` |
| `--c-calendar-year-cell-padding-horizontal` | `var(--c-sys-space-4)` | `padding` |
| `--c-calendar-year-cell-padding-vertical` | `var(--c-sys-space-7)` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-calendar-border-color: var(--c-color-neutral-3);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
