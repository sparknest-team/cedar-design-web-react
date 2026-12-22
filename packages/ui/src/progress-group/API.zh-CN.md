## API

从 `@cedar-design/ui-react/progress-group` 导入 `ProgressGroup`、`ProgressGroupProps`、`ProgressGroupItem` 和 `ProgressGroupInstance`。样式入口为 `@cedar-design/ui-react/progress-group/style`。

### ProgressGroup Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `items` | 分段数据列表。每项可设置 `label`、`value`、`color`、`icon`、`slot`、`class` 和 `tip`。逐段绘制裁切在 `max` 容量内，而图例与说明保留每项的逻辑值 | `readonly ProgressGroupItem[]` | `[]` |
| `max` | 总容量上限（非有限正数时回退为 `100`） | `number` | `100` |
| `mode` | 展示模式，支持条形或圆环 | `'line' \| 'circle'` | `'line'` |
| `orientation` | 条形模式（`mode="line"`）下的排列方向 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `size` | 进度组尺寸 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `circleSize` | 圆环模式下的直径 | `number \| string` | `120` |
| `strokeWidth` | 圆环描边宽度（有效范围裁切在 `1`–`48`） | `number` | `8` |
| `color` | 组的默认颜色；每项自身的 `color` 可覆盖组的默认颜色 | `string` | `-` |
| `showText` | 是否显示总量汇总文本，汇总展示百分比上限为 `100` | `boolean` | `false` |
| `tooltip` | 悬停或聚焦可见分段时是否展示提示，按 `Escape` 可关闭当前提示 | `boolean` | `true` |
| `ariaLabel` | 为进度组根容器（`role="group"`）提供可访问名称；也可透传原生 `aria-label` 或 `aria-labelledby`。各分段使用对应项的 `label` | `string` | `-` |

### ProgressGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderText` | `(scope: { percent: number; value: number; max: number }) => ReactNode` | 自定义总量显示内容。接收 `percent`、`value` 和 `max`，其中展示百分比 `percent` 上限为 `100` |
| `renderTooltip` | `(scope: { item: VisibleSegment; index: number; percent: number }) => ReactNode` | 自定义分段提示内容。接收 `item`、`index` 和 `percent`，其中 `item` 除标准化字段外还包含 `displayPercent` 和 `offset` |
| `slots` | `Readonly<Record<string, ((scope: { item: NormalizedItem; index: number; percent: number }) => ReactNode) \| undefined>>` | 为整个图例项或其 `-leading`、`-label`、`-trailing` 部分提供渲染函数。默认使用 `item` 作为项名称，也可通过对应项的 `slot` 字段自定义名称 |

### ProgressGroup Methods

`ref`（类型 `ProgressGroupInstance`）指向根 `HTMLDivElement`。

## Types

```ts
import {
  ProgressGroup,
  type ProgressGroupInstance,
  type ProgressGroupItem,
  type ProgressGroupMode,
  type ProgressGroupOrientation,
  type ProgressGroupProps,
} from '@cedar-design/ui-react'
```

```ts
export type ProgressGroupMode = "line" | "circle"
export type ProgressGroupOrientation = "horizontal" | "vertical"
export type ProgressGroupInstance = HTMLDivElement
```

## CSS Variables

图形标记默认使用 system content-brand。颜色优先级：item.color → 组件 color → 默认值。自定义颜色需自行验证对比度；几何 Token 保留平台差异。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-progress-group-dot-size` | `var(--c-sys-space-4)` | `height`, `width` |
| `--c-progress-group-font-size` | `var(--c-sys-font-size-sm)` | `font-size` |
| `--c-progress-group-gap` | `var(--c-sys-space-3)` | `gap` |
| `--c-progress-group-item-gap` | `var(--c-sys-space-2)` | `gap` |
| `--c-progress-group-muted-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-progress-group-border-radius` | `9999px` | `border-radius`, `clip-path` |
| `--c-progress-group-size-lg-thickness` | `12px` | `height`, `width` |
| `--c-progress-group-size-md-thickness` | `8px` | `height`, `width` |
| `--c-progress-group-size-sm-thickness` | `4px` | `height`, `width` |
| `--c-progress-group-size-xl-thickness` | `16px` | `height`, `width` |
| `--c-progress-group-size-xs-thickness` | `2px` | `height`, `width` |
| `--c-progress-group-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-progress-group-text-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-progress-group-tooltip-background-color` | `var(--c-sys-color-surface-tooltip)` | `background` |
| `--c-progress-group-tooltip-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-progress-group-tooltip-duration` | `var(--c-sys-motion-duration-fast)` | `animation` |
| `--c-progress-group-tooltip-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-progress-group-tooltip-line-height` | `1.4` | `line-height` |
| `--c-progress-group-tooltip-max-width` | `240px` | `max-width` |
| `--c-progress-group-tooltip-offset` | `var(--c-sys-space-4)` | `bottom`, `height`, `inset-inline-start`, `width` |
| `--c-progress-group-tooltip-padding` | `5px var(--c-sys-space-4)` | `padding` |
| `--c-progress-group-tooltip-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-progress-group-track-color` | `var(--c-sys-color-state-hover)` | `background`, `stroke` |
| `--c-progress-group-transition-duration` | `var(--c-sys-motion-duration-standard)` | `animation`, `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-progress-group-dot-size: var(--c-sys-space-4);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
