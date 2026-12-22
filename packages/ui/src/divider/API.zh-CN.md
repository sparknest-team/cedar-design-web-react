## API

从 `@cedar-design/ui-react/divider` 导入 `Divider`、`DividerProps` 和 `DividerInstance`，从 `@cedar-design/ui-react/divider/style` 导入样式。

### Divider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `orientation` | 分隔线方向（横向或纵向）。 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `description` | 纯文本分隔说明文字；同时传入有效 `children` 时以 `children` 优先。 | `string` | - |
| `textAlign` | 分隔说明文字或节点沿线方向的对齐位置。 | `'start' \| 'center' \| 'end'` | `'center'` |
| `inset` | 沿分隔线方向的起止内缩距离，支持尺寸预设名、数字、CSS 长度或起止边二元组。 | `DividerSize`（`ComponentSize \| number \| string \| [Length] \| [Length, Length]`） | - |
| `spacing` | 分隔线两侧的外边距间距，支持尺寸预设名、数字、CSS 长度或起止边二元组。 | `DividerSize` | `'md'` |
| `type` | 分隔线线条样式。 | `'solid' \| 'dashed' \| 'dotted' \| 'double'` | `'solid'` |
| `hairline` | 是否启用主题细线模式；开启后以主题细线宽度为准，忽略自定义 `thickness`。 | `boolean` | `false` |
| `thickness` | 自定义线条粗细（不小于 `1` 的有限像素数值，`hairline` 未开启时生效）。 | `number` | - |
| `color` | 自定义分隔线颜色。 | `string` | - |
| `opacity` | 自定义分隔线不透明度（`0–1`）。 | `number` | - |

### Divider Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 嵌入分隔线中的自定义标签内容，优先级高于 `description`。 |

### Divider Methods

`ref`（类型 `DividerInstance`，即 `HTMLDivElement`）指向分隔线根 `div` 元素。

## Types

```ts
import {
  Divider,
  type DividerInstance,
  type DividerOrientation,
  type DividerProps,
  type DividerSize,
  type DividerSizePreset,
  type DividerTextAlign,
  type DividerType,
} from '@cedar-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-divider-border-width` | `1px` | `border-inline-start-width`, `border-top-width` |
| `--c-divider-color` | `var(--c-sys-color-border-default)` | `border-inline-start-color`, `border-top-color` |
| `--c-divider-orientation-horizontal-inset-lg` | `32px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--c-divider-orientation-horizontal-inset-md` | `24px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--c-divider-orientation-horizontal-inset-sm` | `16px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--c-divider-orientation-horizontal-inset-xl` | `40px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--c-divider-orientation-horizontal-inset-xs` | `12px` | `margin-inline-end`, `margin-inline-start`, `max-width` |
| `--c-divider-orientation-horizontal-spacing-lg` | `24px` | `margin-block-end`, `margin-block-start` |
| `--c-divider-orientation-horizontal-spacing-md` | `16px` | `margin-block-end`, `margin-block-start` |
| `--c-divider-orientation-horizontal-spacing-sm` | `12px` | `margin-block-end`, `margin-block-start` |
| `--c-divider-orientation-horizontal-spacing-xl` | `32px` | `margin-block-end`, `margin-block-start` |
| `--c-divider-orientation-horizontal-spacing-xs` | `8px` | `margin-block-end`, `margin-block-start` |
| `--c-divider-orientation-vertical-inset-lg` | `8px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--c-divider-orientation-vertical-inset-md` | `6px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--c-divider-orientation-vertical-inset-sm` | `4px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--c-divider-orientation-vertical-inset-xl` | `12px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--c-divider-orientation-vertical-inset-xs` | `2px` | `margin-block-end`, `margin-block-start`, `max-height` |
| `--c-divider-orientation-vertical-spacing-lg` | `16px` | `margin-inline-end`, `margin-inline-start` |
| `--c-divider-orientation-vertical-spacing-md` | `12px` | `margin-inline-end`, `margin-inline-start` |
| `--c-divider-orientation-vertical-spacing-sm` | `8px` | `margin-inline-end`, `margin-inline-start` |
| `--c-divider-orientation-vertical-spacing-xl` | `24px` | `margin-inline-end`, `margin-inline-start` |
| `--c-divider-orientation-vertical-spacing-xs` | `4px` | `margin-inline-end`, `margin-inline-start` |
| `--c-divider-text-align-inset` | `24px` | `height`, `width` |
| `--c-divider-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-divider-text-padding` | `16px` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-divider-color: var(--c-sys-color-border-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
