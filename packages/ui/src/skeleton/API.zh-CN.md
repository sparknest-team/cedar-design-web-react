## API

从 `@cedar-design/ui-react/skeleton` 导入 `Skeleton`、`SkeletonLine`（亦可通过 `Skeleton.Line` 访问）和 `SkeletonShape`（亦可通过 `Skeleton.Shape` 访问），从 `@cedar-design/ui-react/skeleton/style` 导入样式。

### Skeleton Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `loading` | 是否处于加载态。为 `true` 时展示占位并设置 `aria-busy="true"`，为 `false` 时展示 `children`。 | `boolean` | `true` |
| `animation` | 是否启用闪动过渡动画效果。 | `boolean` | `true` |
| `avatar` | 是否显示头像占位。 | `boolean` | `false` |
| `avatarSize` | 头像占位宽高，接受像素数字、纯数字字符串或 CSS 长度。 | `number \| string` | - |
| `card` | 是否显示顶部卡片区占位。 | `boolean` | `false` |
| `cardHeight` | 卡片区占位高度，接受像素数字、纯数字字符串或 CSS 长度。 | `number \| string` | - |
| `title` | 是否显示标题占位行。 | `boolean` | `false` |
| `titleWidth` | 标题占位宽度，接受像素数字、纯数字字符串或 CSS 长度。 | `number \| string` | - |
| `rows` | 内容占位行数。 | `number \| string` | `3` |
| `rowsWidth` | 各内容占位行的宽度数组，每项接受像素数字、纯数字字符串或 CSS 长度。 | `(number \| string)[]` | `[]` |
| `fullscreen` | 加载时是否使用全屏视口占位。 | `boolean` | `false` |
| `fullscreenZIndex` | 全屏视口占位的 `z-index` 层级。 | `number \| string` | `100` |

### Skeleton Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `template` | `ReactNode` | 自定义加载态占位模板，非全屏模式下替换默认的卡片、头像、标题及文本行占位结构。 |
| `children` | `ReactNode` | 加载完成（`loading={false}`）时渲染的实际内容。 |

### Skeleton Methods

`ref`（类型为 `SkeletonInstance`）指向原生的根容器 `HTMLDivElement` 元素。

### SkeletonLine Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `rows` | 文本占位行数。 | `number` | `1` |
| `widths` | 各行文本占位的宽度数组，每项接受像素数字、纯数字字符串或 CSS 长度。 | `(number \| string)[]` | `[]` |
| `lineHeight` | 单行占位高度（单位 px）。 | `number` | `20` |
| `lineSpacing` | 相邻占位行之间的上边距间距（单位 px）。 | `number` | `15` |

### SkeletonLine Methods

`ref`（类型为 `SkeletonLineInstance`）指向原生的 `HTMLUListElement`（`<ul>`）元素。

### SkeletonShape Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `shape` | 图形占位形状，可选方形或圆形。 | `'square' \| 'circle'` | `'square'` |
| `size` | 图形占位尺寸。 | `'sm' \| 'md' \| 'lg'` | `'md'` |

### SkeletonShape Methods

`ref`（类型为 `SkeletonShapeInstance`）指向原生的 `HTMLDivElement` 元素。

## Types

```ts
import {
  Skeleton,
  SkeletonLine,
  SkeletonShape,
  type SkeletonInstance,
  type SkeletonLineInstance,
  type SkeletonLineProps,
  type SkeletonProps,
  type SkeletonShapeInstance,
  type SkeletonShapeProps,
  type SkeletonShapeSize,
  type SkeletonShapeType,
  type SkeletonSize,
} from '@cedar-design/ui-react'
```

```ts
export type SkeletonSize = number | string
export type SkeletonShapeSize = "sm" | "md" | "lg"
export type SkeletonShapeType = "square" | "circle"
export type SkeletonInstance = HTMLDivElement
export type SkeletonShapeInstance = HTMLDivElement
export type SkeletonLineInstance = HTMLUListElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-skeleton-animation-background-color` | `linear-gradient(90deg, transparent, var(--c-sys-color-surface-default), transparent)` | `background` |
| `--c-skeleton-animation-duration` | `1s` | `animation` |
| `--c-skeleton-avatar-background-color` | `var(--c-sys-color-state-hover)` | `background-color` |
| `--c-skeleton-avatar-border-radius` | `50%` | `border-radius` |
| `--c-skeleton-avatar-margin-right` | `var(--c-sys-space-6)` | `margin-inline-end` |
| `--c-skeleton-avatar-size` | `34px` | `height`, `width` |
| `--c-skeleton-card-background-color` | `var(--c-sys-color-state-hover)` | `background-color` |
| `--c-skeleton-card-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-skeleton-card-height` | `160px` | `height` |
| `--c-skeleton-card-margin-bottom` | `var(--c-sys-space-6)` | `margin-bottom` |
| `--c-skeleton-content-padding` | `var(--c-sys-space-6)` | `padding` |
| `--c-skeleton-row-border-radius` | `10px` | `border-radius` |
| `--c-skeleton-row-height` | `12px` | `height` |
| `--c-skeleton-row-margin-top` | `10px` | `margin-top` |
| `--c-skeleton-shape-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-skeleton-shape-size-lg` | `60px` | `height`, `width` |
| `--c-skeleton-shape-size-md` | `48px` | `height`, `width` |
| `--c-skeleton-shape-size-sm` | `36px` | `height`, `width` |
| `--c-skeleton-title-background-color` | `var(--c-sys-color-state-hover)` | `background-color` |
| `--c-skeleton-title-border-radius` | `10px` | `border-radius` |
| `--c-skeleton-title-width` | `50%` | `width` |
| `--c-skeleton-transition-duration` | `var(--c-sys-motion-duration-slow)` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-skeleton-animation-background-color: linear-gradient(90deg, transparent, var(--c-sys-color-surface-default), transparent);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
