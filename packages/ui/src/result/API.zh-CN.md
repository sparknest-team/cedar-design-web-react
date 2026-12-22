## API

从 `@cedar-design/ui-react/result` 导入 `Result`、`ResultProps`、`ResultStatus` 和 `ResultInstance`。样式入口为 `@cedar-design/ui-react/result/style`。

### Result Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 结果状态类型，控制内置图形与语义样式 | `'info' \| 'success' \| 'warning' \| 'danger' \| 'question' \| 'empty' \| '403' \| '404' \| '500'` | `'info'` |
| `imageSize` | 控制内置图形尺寸；纯数字（或整数字符串）按像素（`px`）归一化处理，并传递给 `icon` 渲染函数 | `number \| string` | `-` |
| `animation` | 是否开启内置图形动画 | `boolean` | `true` |

### Result Slots

内置图形默认作为装饰处理（`aria-hidden="true"`）；提供自定义 `icon` 时不自动标记隐藏，由应用自行决定其可访问名称。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 结果标题内容 |
| `subtitle` | `ReactNode` | 附加说明内容 |
| `icon` | `ReactNode \| ((props: { size?: string }) => ReactNode)` | 自定义图标节点或渲染函数；函数形式接收格式化后的 `size` |
| `extra` | `ReactNode` | 操作区内容 |
| `children` | `ReactNode` | 正文补充内容 |

### Result Methods

`ref`（类型 `ResultInstance`）指向根 `HTMLDivElement`。

## Types

```ts
import {
  Result,
  type ResultInstance,
  type ResultProps,
  type ResultStatus,
} from '@cedar-design/ui-react'
```

```ts
export type ResultStatus = (typeof resultStatuses)[number]
export type ResultInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-result-background-color` | `var(--c-sys-color-surface-default)` | `background-color` |
| `--c-result-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-result-content-margin` | `var(--c-sys-space-7) 0 0` | `margin` |
| `--c-result-danger-border-color` | `color-mix(in srgb, var(--c-sys-color-status-danger) 30%, transparent)` | `border-color` |
| `--c-result-danger-color` | `var(--c-sys-color-content-danger)` | `fill` |
| `--c-result-empty-border-color` | `color-mix(in srgb, var(--c-sys-color-content-tertiary) 24%, transparent)` | `border-color` |
| `--c-result-empty-color` | `var(--c-sys-color-content-tertiary)` | `fill` |
| `--c-result-extra-margin` | `var(--c-sys-space-7) 0 0` | `margin` |
| `--c-result-image-size` | `80px` | `border`, `height`, `width` |
| `--c-result-info-border-color` | `color-mix(in srgb, var(--c-sys-color-status-info) 30%, transparent)` | `border-color` |
| `--c-result-info-color` | `var(--c-sys-color-content-info)` | `fill` |
| `--c-result-padding` | `var(--c-spacing-10)` | `padding` |
| `--c-result-question-border-color` | `color-mix(in srgb, var(--c-sys-color-content-secondary) 24%, transparent)` | `border-color` |
| `--c-result-question-color` | `var(--c-sys-color-content-secondary)` | `fill` |
| `--c-result-subtitle-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-result-subtitle-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-result-subtitle-line-height` | `1.5715` | `line-height` |
| `--c-result-subtitle-margin` | `var(--c-sys-space-4) 0 0` | `margin` |
| `--c-result-success-border-color` | `color-mix(in srgb, var(--c-sys-color-status-success) 30%, transparent)` | `border-color` |
| `--c-result-success-color` | `var(--c-sys-color-content-success)` | `fill` |
| `--c-result-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-result-title-font-size` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-result-title-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-result-title-margin` | `var(--c-sys-space-6) 0 0` | `margin` |
| `--c-result-warning-border-color` | `color-mix(in srgb, var(--c-sys-color-status-warning) 30%, transparent)` | `border-color` |
| `--c-result-warning-color` | `var(--c-sys-color-content-warning)` | `fill` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-result-background-color: var(--c-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
