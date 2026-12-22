## API

从 `@cedar-design/ui-react/progress` 导入 `Progress`、`ProgressProps` 和 `ProgressInstance`。样式入口为 `@cedar-design/ui-react/progress/style`。

### Progress Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `percent` | 当前进度百分比。接收数字或纯数值字符串并规范到 `0`–`100`，非法值按 `0` 处理。 | `number \| string` | `0` |
| `mode` | 进度条形态：线形（`line`）或环形（`circle`）。 | `'line' \| 'circle'` | `'line'` |
| `size` | 尺寸预设或 CSS 长度（未设置时继承全局配置）。自定义尺寸在线形模式控制轨道厚度，在圆形模式控制外径直径。 | `ProgressSize` | `-` |
| `strokeWidth` | 显式覆盖进度线条或圆环的笔画粗细。 | `number \| string` | `-` |
| `steps` | 线形确定进度下的条形分段数量（`0`–`1000` 向下取整，`0` 表示连续条形）。 | `number` | `0` |
| `animation` | 线形确定进度条是否启用流光动画效果。 | `boolean` | `false` |
| `indeterminate` | 是否为不确定进度模式；不确定进度不报告当前百分比（省略 `aria-valuenow` 并标记 `aria-busy`）。 | `boolean` | `false` |
| `status` | 进度语义状态；确定进度达到 `100` 且 `status` 为 `'default'` 时自动显示为成功状态（`'success'`）。 | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` |
| `rotate` | 环形进度条起点的额外旋转角度（单位为度）。 | `number` | `0` |

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `color` | 进度前景色，支持纯色字符串或渐变色标对象（如 `{ '0%': '...', '100%': '...' }`）。 | `string \| Record<string, string>` | `-` |
| `track` | 是否显示背景轨道；设为 `false` 时轨道透明且不渲染缓冲层。 | `boolean` | `true` |
| `trackColor` | 自定义轨道背景色。 | `string` | `-` |
| `bufferColor` | 线形进度条缓冲层颜色，支持纯色或渐变色标对象。 | `string \| Record<string, string>` | `-` |
| `showText` | 是否显示进度文字区域。 | `boolean` | `true` |
| `textClass` | 进度文字节点的附加类名。 | `string` | `-` |
| `aria-label` | 为 `progressbar` 节点直接提供无障碍名称。 | `string` | `-` |
| `aria-labelledby` | 关联外部标题元素 ID，为 `progressbar` 提供无障碍名称。 | `string` | `-` |

### Progress Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `text` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | 自定义进度文本内容，优先级高于 `children`；传入渲染函数时接收规范化后的 `{ percent }`。 |
| `children` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | 自定义进度文本内容；传入渲染函数时接收规范化后的 `{ percent }`。 |

### Progress Methods

`ref`（`ProgressInstance`）指向进度条根 `HTMLDivElement` 元素。

## Types

```ts
import {
  Progress,
  type ProgressColor,
  type ProgressInstance,
  type ProgressMode,
  type ProgressProps,
  type ProgressSize,
  type ProgressStatus,
} from '@cedar-design/ui-react'
```

```ts
export type ProgressMode = "line" | "circle"
export type ProgressStatus = SemanticStatus
export type ProgressColor = string | Record<string, string>
export type ProgressInstance = HTMLDivElement
```

## CSS Variables

环形 `stroke-width` 按组件实际 CSS 上下文解析，例如 `1em`、`calc()`、`var()` 和百分比；百分比相对于环形直径。字体、变量或尺寸变化时重新计算，描边最大为直径的 99%。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-progress-animation-duration` | `1.5s` | `animation`, `animation-delay` |
| `--c-progress-danger-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-progress-default-color` | `var(--c-sys-color-action-primary)` | `color` |
| `--c-progress-font-size` | `var(--c-sys-font-size-sm)` | `font-size` |
| `--c-progress-info-color` | `var(--c-sys-color-content-info)` | `color` |
| `--c-progress-line-border-radius` | `9999px` | `border-radius` |
| `--c-progress-primary-color` | `var(--c-sys-color-action-primary)` | `color` |
| `--c-progress-secondary-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-progress-steps-gap` | `var(--c-sys-space-2)` | `gap` |
| `--c-progress-success-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-progress-tertiary-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-progress-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-progress-text-gap` | `var(--c-sys-space-4)` | `gap` |
| `--c-progress-track-color` | `var(--c-sys-color-state-hover)` | `background`, `stroke` |
| `--c-progress-transition-duration` | `var(--c-sys-motion-duration-standard)` | `transition` |
| `--c-progress-warning-color` | `var(--c-sys-color-content-warning)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-progress-danger-color: var(--c-sys-color-content-danger);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
