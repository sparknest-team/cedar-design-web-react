## API

从 `@cedar-design/ui-react/breadcrumb` 导入 `Breadcrumb`、`BreadcrumbItem` 及相关类型，从 `@cedar-design/ui-react/breadcrumb/style` 导入样式。

### Breadcrumb Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `routes` | 传入包含 `label`、`path` 及可选下拉子项 `children` 的路由对象数组；未传时可直接通过 `children` 编写 `Breadcrumb.Item`。默认最后一项标记为当前页（`aria-current="page"`）。 | `BreadcrumbRoute[]` | - |
| `maxCount` | 最大直接展示项数（非负整数）；超出时自动折叠中间路径项，`0` 表示不折叠。 | `number` | `0` |

### Breadcrumb Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 子级 `Breadcrumb.Item`（`BreadcrumbItem`）节点列表。 |
| `separator` | `ReactNode`，默认 `'/'` | 全局路径分隔符内容，子项可单独覆盖。 |
| `itemRender` | `(scope: { route: BreadcrumbRoute; routes: BreadcrumbRoute[]; paths: string[] }) => ReactNode` | 使用 `routes` 配置时自定义每一项路径或链接的渲染函数。 |
| `moreIcon` | `(scope: BreadcrumbMoreIconSlotProps) => ReactNode` | 中间项被折叠时的自定义省略图标渲染函数，参数包含 `{ omittedItems, count, start, end }`。 |

### Breadcrumb Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | 选择某项路由下拉菜单中的条目时触发，`route` 包含原始的 `label` 与 `path`。 |

### Breadcrumb Methods

`ref`（类型 `BreadcrumbInstance`，即 `HTMLDivElement`）指向面包屑根 `div` 元素。

### BreadcrumbItem Props

可通过 `Breadcrumb.Item` 或 `BreadcrumbItem` 使用。当同一项同时配置了链接 `href` 和下拉菜单时，组件会渲染独立的下拉菜单按钮。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `href` | 导航链接地址；提供后主体渲染为原生 `a` 元素。 | `string` | - |
| `index` | 显式覆盖当前项在面包屑中的位置索引。 | `number` | - |
| `droplist` | 当前面包屑项关联的下拉路由选项列表。 | `BreadcrumbRoute[]` | - |
| `dropdownProps` | 透传给下拉 `Menu` 组件的配置项。 | `Omit<MenuProps, 'children' \| 'content'>` | - |

### BreadcrumbItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 面包屑项显示内容。 |
| `separator` | `ReactNode` | 覆盖当前项对应的分隔符内容。 |
| `dropdownContent` | `ReactNode` | 自定义下拉菜单面板内容（可替代 `droplist`）。 |

### BreadcrumbItem Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | 从当前项的 `droplist` 下拉菜单中选择路由条目时触发。 |
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | 点击当前面包屑项主体（非折叠省略项）时触发。 |

### BreadcrumbItem Methods

`ref`（类型 `BreadcrumbItemInstance`，即 `HTMLElement`）指向当前项实际渲染的原生 `a`、`button` 或 `div` 元素。

## Types

```ts
import {
  BreadcrumbItem,
  Breadcrumb,
  type BreadcrumbInstance,
  type BreadcrumbItemInstance,
  type BreadcrumbItemProps,
  type BreadcrumbMoreIconSlotProps,
  type BreadcrumbProps,
  type BreadcrumbRoute,
} from '@cedar-design/ui-react'
```

```ts
export type BreadcrumbInstance = HTMLDivElement
export type BreadcrumbItemInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-breadcrumb-background-color` | `transparent` | `background-color` |
| `--c-breadcrumb-background-color-hover` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-breadcrumb-dropdown-icon` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-breadcrumb-font-weight-active` | `var(--c-sys-font-weight-regular)` | `font-weight` |
| `--c-breadcrumb-icon-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-breadcrumb-link-text-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-breadcrumb-link-text-color-hover` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-breadcrumb-margin-dropdown-icon-left` | `var(--c-sys-space-2)` | `margin-inline-start` |
| `--c-breadcrumb-margin-separator-horizontal` | `var(--c-sys-space-2)` | `margin` |
| `--c-breadcrumb-padding-text-horizontal` | `var(--c-sys-space-4)` | `margin`, `margin-inline-end`, `padding` |
| `--c-breadcrumb-separator-color` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-breadcrumb-separator-font-size` | `inherit` | `font-size` |
| `--c-breadcrumb-separator-margin` | `0 var(--c-breadcrumb-margin-separator-horizontal)` | `margin` |
| `--c-breadcrumb-size-dropdown-icon` | `var(--c-size-3)` | `font-size` |
| `--c-breadcrumb-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-breadcrumb-size-text-height` | `var(--c-size-6)` | `line-height` |
| `--c-breadcrumb-text-border-radius-hover` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-breadcrumb-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-breadcrumb-text-color-active` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-breadcrumb-touch-target-size` | `44px` | `min-height`, `min-width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-breadcrumb-icon-color: var(--c-sys-color-content-tertiary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
