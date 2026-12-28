## API

从 `@cedar-design/ui-react/link` 导入 `Link`、`LinkProps`、`LinkInstance` 和 `LinkUnderline`，从 `@cedar-design/ui-react/link/style` 导入样式。

### Link Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `href` | 目标跳转地址；禁用或加载期间会暂时移除有效 `href` 直至恢复可用。 | `string` | - |
| `target` | 浏览上下文目标，透传给原生 `a` 元素（禁用或加载期间暂停生效）。 | `HTMLAttributeAnchorTarget` | - |
| `rel` | 链接关系属性，透传给原生 `a` 元素（禁用或加载期间暂停生效）。 | `string` | - |
| `download` | 下载属性，透传给原生 `a` 元素。 | `boolean \| string` | - |
| `disabled` | 禁用状态下不会执行导航或触发 `onClick` 回调，同时移出 `Tab` 焦点顺序并移除有效跳转地址，恢复可用后重新生效。 | `boolean` | `false` |
| `loading` | 加载状态下展示旋转指示器、设置 `aria-busy`，且同样阻止导航与 `onClick`、移出 `Tab` 顺序并移除有效跳转地址。 | `boolean` | `false` |
| `size` | 链接字号与图标尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `status` | 链接语义状态颜色。 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `hoverable` | 悬停时是否显示底色背景反馈。 | `boolean` | `false` |
| `underline` | 下划线显示策略（常显、仅悬停显示或不显示）。 | `'always' \| 'hover' \| 'none'` | `'none'` |

### Link Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 链接文本或内联子节点内容。 |
| `icon` | `boolean \| ReactNode` | 设为 `true` 时展示内置装饰链接图标，也可传入自定义图标节点（`loading` 期间统一显示加载图标）。 |

### Link Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLAnchorElement>) => void` | 点击链接时触发；处于 `disabled` 或 `loading` 状态时阻止默认跳转且不会调用该回调。 |

### Link Methods

`ref`（类型 `LinkInstance`，即 `HTMLAnchorElement`）指向原生 `a` 链接元素。

## Types

```ts
import {
  linkUnderlines,
  Link,
  type LinkInstance,
  type LinkProps,
  type LinkSize,
  type LinkUnderline,
} from '@cedar-design/ui-react'
```

```ts
export type LinkUnderline = (typeof linkUnderlines)[number]
export type LinkSize = ComponentSize
export type LinkInstance = HTMLAnchorElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-link-background-color-active` | `var(--c-sys-color-fill-default)` | `background-color` |
| `--c-link-background-color-hover` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-link-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-link-color-focus` | `currentColor` | 组件样式 |
| `--c-link-focus-offset` | `2px` | 组件样式 |
| `--c-link-focus-opacity` | `0.8` | 组件样式 |
| `--c-link-focus-width` | `2px` | 组件样式 |
| `--c-link-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-link-line-height` | `var(--c-line-height)` | `line-height` |
| `--c-link-margin-icon-right` | `var(--c-sys-space-3)` | `margin-inline-end` |
| `--c-link-padding-horizontal` | `var(--c-sys-space-2)` | `padding` |
| `--c-link-padding-vertical` | `1px` | `padding` |
| `--c-link-icon-size` | `1em` | `font-size` |
| `--c-link-size-lg-font-size` | `var(--c-sys-font-size-lg)` | `font-size` |
| `--c-link-size-md-font-size` | `var(--c-link-font-size)` | `font-size` |
| `--c-link-size-sm-font-size` | `var(--c-sys-font-size-sm)` | `font-size` |
| `--c-link-size-xl-font-size` | `var(--c-sys-font-size-xl)` | `font-size` |
| `--c-link-size-xs-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-link-spin-duration` | `1s` | `animation` |
| `--c-link-text-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-link-text-color-active` | `var(--c-link-text-color)` | `color` |
| `--c-link-text-color-default` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-link-text-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-link-text-color-error` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-link-text-color-error-active` | `var(--c-link-text-color-error)` | `color` |
| `--c-link-text-color-error-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-link-text-color-error-hover` | `var(--c-link-text-color-error)` | `color` |
| `--c-link-text-color-error-loading` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-link-text-color-hover` | `var(--c-link-text-color)` | `color` |
| `--c-link-text-color-info` | `var(--c-sys-color-content-info)` | `color` |
| `--c-link-text-color-loading` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-link-text-color-primary` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-link-text-color-secondary` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-link-text-color-success` | `var(--c-sys-color-content-success)` | `color` |
| `--c-link-text-color-success-active` | `var(--c-link-text-color-success)` | `color` |
| `--c-link-text-color-success-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-link-text-color-success-hover` | `var(--c-link-text-color-success)` | `color` |
| `--c-link-text-color-success-loading` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-link-text-color-tertiary` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-link-text-color-warning` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-link-text-color-warning-active` | `var(--c-link-text-color-warning)` | `color` |
| `--c-link-text-color-warning-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-link-text-color-warning-hover` | `var(--c-link-text-color-warning)` | `color` |
| `--c-link-text-color-warning-loading` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-link-transition-duration` | `0.15s` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-link-border-radius: var(--c-sys-radius-sm);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 样式定制

优先通过 `--c-link-*` CSS 变量定制外观。键盘焦点支持 `--c-link-focus-width`（2px）、`--c-link-focus-offset`（2px）、`--c-link-color-focus`（currentColor）和 `--c-link-focus-opacity`（0.8）。启用减少动态效果时，关闭加载旋转和过渡。

文字配色与 Button 的 text 变体一致：default 使用 content-primary，secondary / tertiary 使用 content-secondary，彩色状态使用对应 content 语义色，禁用和加载使用 content-disabled。两品牌明暗模式均继承这些规则。

尺寸变量：`--c-link-size-xs-font-size`, `--c-link-size-sm-font-size`, `--c-link-size-md-font-size`, `--c-link-size-lg-font-size`, `--c-link-size-xl-font-size`。默认分别为 12 / 13 / 14 / 16 / 18px；md 引用原有 `--c-link-font-size`，图标和加载图标使用 1em。
