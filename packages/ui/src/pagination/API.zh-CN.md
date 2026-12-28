## API

从 `@cedar-design/ui-react/pagination` 导入 `Pagination`，从 `@cedar-design/ui-react/pagination/style` 导入样式。

### Pagination Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `total` | 记录总数（必填，非负安全整数）。 | `number` | `-` |
| `modelValue` | 受控当前页码，页码从 `1` 开始；配合 `onModelValueChange` 或 `onChange` 管理翻页。 | `number` | `-` |
| `defaultValue` | 非受控初始页码，从 `1` 开始。 | `number` | `1` |
| `pageSize` | 受控每页记录数（正安全整数）。 | `number` | `-` |
| `defaultPageSize` | 非受控初始每页记录数。 | `number` | `10` |
| `autoAdjust` | 切换每页条数后尽量保留原首条记录，并在数据缩减时将页码限制在有效范围。同批调整每页条数并指定页码时，使用指定页码当时生效的每页条数。 | `boolean` | `true` |
| `disabled` | 禁用全部分页交互控件。 | `boolean` | `false` |
| `hideOnSinglePage` | 最多只有一页时隐藏分页组件。 | `boolean` | `false` |

按 `Enter` 或离开跳页输入框可提交页码修改；布局暂时移除跳页输入框时会保留未提交内容，当前页变化后清除旧输入。已聚焦的省略号按钮在跳页后消失时，焦点会移到实际选中的页码。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `simple` | 直接启用简洁分页布局。 | `boolean` | `false` |
| `responsive` | 是否按容器宽度自动切换为紧凑简洁布局。 | `boolean` | `true` |
| `compactBreakpoint` | `responsive` 开启时触发简洁布局的容器宽度断点（像素）。 | `number` | `480` |
| `showTotal` | 是否显示总记录数。 | `boolean` | `false` |
| `showJumper` | 是否显示快速跳页输入框。 | `boolean` | `false` |
| `showPageSize` | 是否显示每页条数选择器。 | `boolean` | `false` |
| `pageSizeOptions` | 每页条数选择器的候选数值列表（非空正安全整数数组）。 | `readonly number[]` | `[10, 20, 30, 40, 50]` |
| `pageSizeProps` | 透传给每页条数选择器的配置项。 | `PaginationPageSizeProps` | `-` |
| `showMore` | 是否展示更多页提示省略状态。 | `boolean` | `false` |
| `baseSize` | 触发省略折叠前的基准页码窗口大小（`1`–`201`）。 | `number` | `6` |
| `bufferSize` | 当前页两侧显示的相邻缓冲页码数（`0`–`100`）。 | `number` | `2` |
| `size` | 分页控件尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `elevation` | 分页按钮投影等级；`true` 对应第 2 级。 | `boolean \| number` | `false` |
| `pageItemStyle` | 普通页码项的自定义行内样式。 | `CSSProperties` | `-` |
| `activePageItemStyle` | 当前激活页码项的自定义行内样式。 | `CSSProperties` | `-` |

### Pagination Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderTotal` | `(scope: { total: number }) => ReactNode` | 自定义总记录数展示内容。 |
| `renderPageItem` | `(scope: { page: number }) => ReactNode` | 自定义数字页码项内容。 |
| `renderPageItemStep` | `(scope: { type: 'previous' \| 'next' }) => ReactNode` | 自定义上一页与下一页翻页控件内容，回调接收 `previous` 或 `next` 类型。 |
| `renderPageItemEllipsis` | `() => ReactNode` | 自定义省略项内容。 |
| `jumperPrepend` | `ReactNode` | 在完整布局的跳页输入框前加入自定义内容。 |
| `jumperAppend` | `ReactNode` | 在完整布局的跳页输入框后加入自定义内容。 |

### Pagination Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onModelValueChange` | `(page: number) => void` | 页码更新时触发；翻页或自动校正时先调用 `onModelValueChange`，再调用 `onChange`。 |
| `onChange` | `(page: number) => void` | 页码变化或自动校正完成时触发，在 `onModelValueChange` 之后调用。 |
| `onPageSizeUpdate` | `(size: number) => void` | 切换每页条数时触发；先调用 `onPageSizeUpdate`，再调用 `onPageSizeChange`。 |
| `onPageSizeChange` | `(size: number) => void` | 每页条数变更时触发，在 `onPageSizeUpdate` 之后调用。 |

### Pagination Methods

`ref`（`PaginationInstance`）指向分页根 `HTMLElement` 元素。

## Types

```ts
import {
  Pagination,
  type PaginationInstance,
  type PaginationPageSizeProps,
  type PaginationProps,
} from '@cedar-design/ui-react'
```

```ts
export type PaginationInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-pagination-background-color-active` | `var(--c-sys-color-state-selected)` | `background` |
| `--c-pagination-color-active` | `var(--c-sys-color-content-accent)` | `color` |
| `--c-pagination-background-color-disabled` | `var(--c-sys-color-surface-muted)` | `background` |
| `--c-pagination-color-disabled` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-pagination-color-focus` | `var(--c-sys-color-accent)` | 组件样式 |
| `--c-pagination-focus-offset` | `1px` | 组件样式 |
| `--c-pagination-focus-space` | `4px` | `padding` |
| `--c-pagination-focus-width` | `2px` | 组件样式 |
| `--c-pagination-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-pagination-gap` | `var(--c-sys-space-5)` | `gap` |
| `--c-pagination-background-color-hover` | `var(--c-sys-color-surface-muted)` | `background` |
| `--c-pagination-icon-size` | `16px` | `height`, `width` |
| `--c-pagination-input-width` | `32px` | `width` |
| `--c-pagination-item-background-color` | `transparent` | `background` |
| `--c-pagination-item-border-color` | `transparent` | `border` |
| `--c-pagination-item-border-radius` | `var(--c-sys-control-border-radius)` | `border-radius` |
| `--c-pagination-item-border-width` | `var(--c-sys-control-border-width)` | `border` |
| `--c-pagination-item-gap` | `var(--c-sys-space-2)` | `gap`, `padding-inline-start` |
| `--c-pagination-item-padding` | `var(--c-sys-space-4)` | `padding` |
| `--c-pagination-select-width` | `max-content` | `width` |
| `--c-pagination-size-lg` | `44px` | `height`, `min-height`, `min-width` |
| `--c-pagination-size-md` | `36px` | `height`, `min-height`, `min-width` |
| `--c-pagination-size-sm` | `28px` | `height`, `min-height`, `min-width` |
| `--c-pagination-size-xl` | `52px` | `height`, `min-height`, `min-width` |
| `--c-pagination-size-xs` | `24px` | `height`, `min-height`, `min-width` |
| `--c-pagination-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-pagination-touch-size` | `44px` | `height`, `min-height` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-pagination-background-color-active: var(--c-sys-color-state-selected);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
