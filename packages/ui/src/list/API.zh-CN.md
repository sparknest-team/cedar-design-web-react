## API

从 `@cedar-design/ui-react/list` 导入 `List`、`ListItem` 及虚拟列表相关类型，从 `@cedar-design/ui-react/list/style` 导入样式。

### List Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `data` | 数据源数组，配合 `renderItem` 渲染列表行；同时传入 `children` 子项时以 `children` 优先。 | `readonly T[]` | - |
| `size` | 列表内边距与字号密度尺寸。 | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `bordered` | 是否显示列表外边框。 | `boolean` | `true` |
| `split` | 是否显示列表行之间的分隔线。 | `boolean` | `true` |
| `loading` | 是否显示加载状态并将列表标记为忙碌。 | `boolean` | `false` |
| `maxHeight` | 限制列表滚动区域的最大高度（`0` 表示不限制）。 | `number \| string` | `0` |
| `scrollbar` | 自定义滚动条配置；传入 `false` 时使用浏览器原生滚动条。 | `boolean \| ListScrollbarProps` | `true` |
| `virtualListProps` | 为 `data` 数据行启用虚拟滚动视口，支持配置 `height`、`estimatedSize`、`fixedSize`、`threshold`、`buffer`、`itemKey` 和 `component`；当列表行可能发生顺序移动时，请通过 `itemKey` 提供稳定唯一键。 | `ListVirtualListProps<T>` | - |

### List Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 直接传入 `List.Item`（`ListItem`）子项节点，优先级高于 `data` + `renderItem`。 |
| `renderItem` | `(scope: { item: T; index: number }) => ReactNode` | 使用 `data` 渲染每一行的回调函数。 |
| `header` | `ReactNode` | 自定义列表头部区域内容。 |
| `footer` | `ReactNode` | 自定义列表尾部区域内容。 |
| `empty` | `ReactNode` | 列表无数据时的自定义空状态节点。 |

### List Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onScroll` | `(event: Event) => void` | 列表滚动容器滚动时接收原生滚动事件。 |

### List Methods

通过 `ref`（类型 `ListInstance` / `ListExpose`）调用虚拟列表定位方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollIntoView` | `(options: { index?: number; key?: string \| number; align?: 'top' \| 'bottom' \| 'auto' }) => void` | 在启用 `virtualListProps` 的虚拟视口中按 `index` 或 `key` 滚动定位数据行。目标行位于视口外时会先按估算位置跳转滚动，待目标行实际挂载后再按真实行位置完成对齐校正。 |

### ListItem Slots

可通过 `List.Item` 或 `ListItem` 声明列表行（`role="listitem"`）。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 列表行主体内容。 |
| `prefix` | `ReactNode` | 列表行起始侧前置内容。 |
| `suffix` | `ReactNode` | 列表行末尾侧后置内容。 |

### ListItem Methods

`ref`（类型 `ListItemInstance`，即 `HTMLDivElement`）指向单个列表行根 `div` 元素。

## Types

```ts
import {
  ListItem,
  List,
  type ListEmits,
  type ListExpose,
  type ListInstance,
  type ListItemInstance,
  type ListItemProps,
  type ListProps,
  type ListScrollbarProps,
  type ListScrollOptions,
  type ListSize,
  type ListSlots,
  type ListVirtualListProps,
} from '@cedar-design/ui-react'
```

```ts
export type ListSize = "sm" | "md" | "lg"
export type ListItemInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-list-background-color` | `transparent` | `background` |
| `--c-list-border-color` | `var(--c-sys-surface-card-border-color)` | `border`, `border-bottom`, `border-top` |
| `--c-list-border-radius` | `var(--c-sys-surface-card-border-radius)` | `border-radius` |
| `--c-list-border-width` | `var(--c-sys-surface-card-border-width)` | `border`, `border-bottom`, `border-top` |
| `--c-list-box-shadow` | `var(--c-sys-surface-card-shadow)` | `box-shadow` |
| `--c-list-empty-color` | `var(--c-list-text-color)` | `color` |
| `--c-list-empty-padding` | `16px` | `padding` |
| `--c-list-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-list-font-size-header` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-list-font-weight-header` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-list-item-prefix-margin-right` | `var(--c-sys-space-7)` | `margin-inline-end` |
| `--c-list-item-suffix-margin-left` | `var(--c-sys-space-7)` | `margin-inline-start` |
| `--c-list-line-height` | `var(--c-line-height)` | `line-height` |
| `--c-list-line-height-header` | `1.5` | `line-height` |
| `--c-list-loading-padding` | `0px` | `padding` |
| `--c-list-size-lg-padding-horizontal-footer` | `var(--c-list-size-lg-padding-horizontal-item)` | `padding` |
| `--c-list-size-lg-padding-horizontal-header` | `var(--c-sys-space-7)` | `padding` |
| `--c-list-size-lg-padding-horizontal-item` | `var(--c-sys-space-7)` | `padding` |
| `--c-list-size-lg-padding-vertical-footer` | `var(--c-list-size-lg-padding-vertical-item)` | `padding` |
| `--c-list-size-lg-padding-vertical-header` | `var(--c-sys-space-6)` | `padding` |
| `--c-list-size-lg-padding-vertical-item` | `17px` | `padding` |
| `--c-list-size-md-padding-horizontal-footer` | `var(--c-list-size-md-padding-horizontal-item)` | `padding` |
| `--c-list-size-md-padding-horizontal-header` | `var(--c-sys-space-6)` | `padding` |
| `--c-list-size-md-padding-horizontal-item` | `var(--c-sys-space-6)` | `padding` |
| `--c-list-size-md-padding-vertical-footer` | `var(--c-list-size-md-padding-vertical-item)` | `padding` |
| `--c-list-size-md-padding-vertical-header` | `var(--c-sys-space-5)` | `padding` |
| `--c-list-size-md-padding-vertical-item` | `13px` | `padding` |
| `--c-list-size-sm-padding-horizontal-footer` | `var(--c-list-size-sm-padding-horizontal-item)` | `padding` |
| `--c-list-size-sm-padding-horizontal-header` | `var(--c-sys-space-5)` | `padding` |
| `--c-list-size-sm-padding-horizontal-item` | `var(--c-sys-space-5)` | `padding` |
| `--c-list-size-sm-padding-vertical-footer` | `var(--c-list-size-sm-padding-vertical-item)` | `padding` |
| `--c-list-size-sm-padding-vertical-header` | `var(--c-sys-space-4)` | `padding` |
| `--c-list-size-sm-padding-vertical-item` | `9px` | `padding` |
| `--c-list-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-list-text-color-header` | `var(--c-sys-color-content-primary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-list-background-color: transparent;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
