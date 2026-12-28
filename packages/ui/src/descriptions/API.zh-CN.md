## API

从 `@cedar-design/ui-react/descriptions` 导入 `Descriptions`、`DescriptionsItem` 及相关类型，从 `@cedar-design/ui-react/descriptions/style` 导入样式。

### Descriptions Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `data` | 包含 `label`、`value` 和可选 `span` 的描述记录数组；也可改用 `DescriptionsItem` 子节点声明。 | `readonly DescriptionsData[]` | `[]` |
| `column` | 单行展示的固定列数或断点对象；响应式列数按组件所属文档的视口宽度计算。 | `number \| ResponsiveValue` | `3` |
| `layout` | 标签与值的排列布局方式。 | `'horizontal' \| 'vertical' \| 'inline-horizontal' \| 'inline-vertical' \| 'inline-auto'` | `'horizontal'` |
| `tableLayout` | 底层表格的 `table-layout` 列宽计算策略。 | `'auto' \| 'fixed'` | `'auto'` |
| `align` | 标签和值的文本对齐方式，可统一设置也可分别指定。 | `'left' \| 'right' \| 'center' \| { label?: 'left' \| 'right' \| 'center'; value?: 'left' \| 'right' \| 'center' }` | `'left'` |
| `size` | 描述列表密度尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `bordered` | 是否展示带边框的表格样式。 | `boolean` | `false` |
| `labelStyle` | 标签单元格自定义样式。 | `CSSProperties` | - |
| `valueStyle` | 值单元格自定义样式。 | `CSSProperties` | - |
| `aria-label` | 为描述表格提供原生可访问名称。 | `string` | - |
| `aria-labelledby` | 关联外部标题元素 ID 为描述表格命名。 | `string` | - |
| `ariaLabel` | 可访问名称的驼峰属性别名。 | `string` | - |

### Descriptions Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 描述列表顶部标题内容，同时可用于自动关联表格的可访问名称。 |
| `children` | `ReactNode` | 子级 `DescriptionsItem`（`Descriptions.DescriptionsItem`）节点列表。 |
| `renderLabel` | `(scope: { index: number; data: DescriptionsData; label: ReactNode \| (() => ReactNode) }) => ReactNode` | 使用 `data` 配置时自定义每条记录的标签渲染。 |
| `renderValue` | `(scope: { index: number; data: DescriptionsData; value: ReactNode \| (() => ReactNode) }) => ReactNode` | 使用 `data` 配置时自定义每条记录的值渲染。 |

### Descriptions Methods

`ref`（类型 `DescriptionsInstance`，即 `HTMLDivElement`）指向描述列表外层根 `div` 元素。

### DescriptionsItem Props

可通过 `DescriptionsItem` 或 `Descriptions.DescriptionsItem` 声明描述子项。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `span` | 当前描述项占用的栅格列数（正整数）。 | `number` | `1` |

### DescriptionsItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `label` | `ReactNode \| (() => ReactNode)` | 当前描述项的标签内容或渲染函数。 |
| `children` | `ReactNode` | 当前描述项的值内容节点。 |

## Types

```ts
import {
  DescriptionsItem,
  Descriptions,
  type DescriptionsAlign,
  type DescriptionsData,
  type DescriptionsInstance,
  type DescriptionsItemInstance,
  type DescriptionsItemProps,
  type DescriptionsItemSlots,
  type DescriptionsLayout,
  type DescriptionsProps,
  type DescriptionsSlotProps,
  type DescriptionsSlots,
} from '@cedar-design/ui-react'
```

```ts
export type DescriptionsLayout = (typeof layouts)[number]
export type DescriptionsAlign = Align | {label?: Align
export type DescriptionsInstance = HTMLDivElement
export type DescriptionsItemInstance = null
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-descriptions-border-background-color-label` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-descriptions-border-color` | `var(--c-color-neutral-3)` | `border`, `border-bottom`, `border-inline-end` |
| `--c-descriptions-border-item-size-lg-padding-horizontal` | `var(--c-sys-space-7)` | `padding`, `padding-inline-end` |
| `--c-descriptions-border-item-size-lg-padding-vertical` | `9px` | `padding` |
| `--c-descriptions-border-item-size-md-padding-horizontal` | `var(--c-sys-space-7)` | `padding`, `padding-inline-end` |
| `--c-descriptions-border-item-size-md-padding-vertical` | `5px` | `padding` |
| `--c-descriptions-border-item-size-sm-padding-horizontal` | `var(--c-sys-space-7)` | `padding`, `padding-inline-end` |
| `--c-descriptions-border-item-size-sm-padding-vertical` | `3px` | `padding` |
| `--c-descriptions-border-item-size-xl-padding-horizontal` | `var(--c-sys-space-7)` | `padding`, `padding-inline-end` |
| `--c-descriptions-border-item-size-xl-padding-vertical` | `var(--c-sys-space-5)` | `padding` |
| `--c-descriptions-border-item-size-xs-padding-horizontal` | `var(--c-sys-space-7)` | `padding`, `padding-inline-end` |
| `--c-descriptions-border-item-size-xs-padding-vertical` | `3px` | `padding` |
| `--c-descriptions-border-radius` | `var(--c-sys-surface-card-border-radius)` | `border-radius` |
| `--c-descriptions-border-style` | `solid` | `border`, `border-bottom`, `border-inline-end` |
| `--c-descriptions-border-width` | `var(--c-sys-surface-card-border-width)` | `border`, `border-bottom`, `border-inline-end` |
| `--c-descriptions-box-shadow` | `var(--c-sys-surface-card-shadow)` | `box-shadow` |
| `--c-descriptions-font-size-title` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-descriptions-font-weight-text-label` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-descriptions-font-weight-text-value` | `var(--c-sys-font-weight-regular)` | `font-weight` |
| `--c-descriptions-font-weight-title` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-descriptions-inline-vertical-padding-extra` | `5px` | `padding` |
| `--c-descriptions-item-label-inline-margin-bottom` | `var(--c-sys-space-1)` | `margin-bottom` |
| `--c-descriptions-item-label-inline-margin-right` | `var(--c-sys-space-2)` | `margin-inline-end` |
| `--c-descriptions-item-label-padding-horizontal` | `var(--c-sys-space-2)` | `padding` |
| `--c-descriptions-item-size-lg-spacing-bottom` | `var(--c-sys-space-5)` | `padding-bottom` |
| `--c-descriptions-item-size-md-spacing-bottom` | `var(--c-sys-space-4)` | `padding`, `padding-bottom` |
| `--c-descriptions-item-size-sm-spacing-bottom` | `var(--c-sys-space-2)` | `padding-bottom` |
| `--c-descriptions-item-size-xl-spacing-bottom` | `var(--c-sys-space-6)` | `padding-bottom` |
| `--c-descriptions-item-size-xs-spacing-bottom` | `var(--c-sys-space-1)` | `padding-bottom` |
| `--c-descriptions-size-lg-font-size-text` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-descriptions-size-lg-title-margin-bottom` | `var(--c-sys-space-7)` | `margin-bottom` |
| `--c-descriptions-size-md-font-size-text` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-descriptions-size-md-title-margin-bottom` | `var(--c-sys-space-6)` | `margin-bottom` |
| `--c-descriptions-size-sm-font-size-text` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-descriptions-size-sm-title-margin-bottom` | `var(--c-sys-space-4)` | `margin-bottom` |
| `--c-descriptions-size-xl-font-size-text` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-descriptions-size-xl-title-margin-bottom` | `var(--c-sys-space-7)` | `margin-bottom` |
| `--c-descriptions-size-xs-font-size-text` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-descriptions-size-xs-title-margin-bottom` | `var(--c-sys-space-3)` | `margin-bottom` |
| `--c-descriptions-text-color-label` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-descriptions-text-color-value` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-descriptions-title-color` | `var(--c-sys-color-content-primary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-descriptions-border-color: var(--c-color-neutral-3);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
