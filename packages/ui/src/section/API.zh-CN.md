## API

从 `@cedar-design/ui-react/section` 导入 `Section`、`SectionProps` 和 `SectionInstance`，从 `@cedar-design/ui-react/section/style` 导入样式。

### Section Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `id` | 分区根元素的标识。未传入时自动生成，并用于关联标题（`aria-labelledby`）和描述（`aria-describedby`）的无障碍名称与说明。 | `string` | - |
| `headingLevel` | 标题层级，对应渲染 `h1` 至 `h6` 元素。 | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `4` |
| `size` | 分区尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 分区外观变体。 | `'heading-line' \| 'plain' \| 'tonal' \| 'outline'` | `'heading-line'` |
| `status` | 分区语义状态。 | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | - |
| `showMarker` | 是否显示强调标记。 | `boolean` | `false` |
| `markerPlacement` | 标记显示位置，可在标题旁（`'title'`）或整个分区边缘（`'section'`）显示。 | `'title' \| 'section'` | `'title'` |
| `flush` | 取消正文区内边距（保留标题区内边距），便于内部列表、表格或自定义整行组件贴边铺满。 | `boolean` | `false` |

放在行内 `Form` 中时，分区正文内容会保留行内字段布局。

### Section Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 分区标题内容。有内容时作为分区的无障碍名称（`aria-labelledby`）关联到根元素。 |
| `description` | `ReactNode` | 分区描述内容。有内容时作为分区的无障碍说明（`aria-describedby`）关联到根元素。 |
| `extra` | `ReactNode` | 标题区右侧的附加操作或补充内容。 |
| `children` | `ReactNode` | 分区正文内容。 |

### Section Methods

`ref`（类型为 `SectionInstance`）指向原生的 `<section>`（`HTMLElement`）根元素。

## Types

```ts
import {
  Section,
  type SectionHeadingLevel,
  type SectionInstance,
  type SectionMarkerPlacement,
  type SectionProps,
  type SectionSize,
  type SectionSlots,
  type SectionStatus,
  type SectionVariant,
} from '@cedar-design/ui-react'
```

```ts
export type SectionSize = ComponentSize
export type SectionMarkerPlacement = "title" | "section"
export type SectionVariant = "heading-line" | "plain" | "tonal" | "outline"
export type SectionHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6
export type SectionInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-section-accent-color` | `var(--c-sys-color-action-primary)` | `background`, `background-color`, `border`, `border-inline-start` |
| `--c-section-after-gap` | `24px` | `margin-block`, `padding-block-start` |
| `--c-section-before-gap` | `32px` | `padding-block-start` |
| `--c-section-card-background-color` | `var(--c-sys-color-surface-default)` | `background-color` |
| `--c-section-card-box-shadow` | `var(--c-sys-surface-card-shadow)` | `box-shadow` |
| `--c-section-card-padding` | `16px` | `padding` |
| `--c-section-card-border-radius` | `var(--c-sys-surface-card-border-radius)` | `border-radius` |
| `--c-section-content-size` | `14px` | `font-size` |
| `--c-section-description-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-section-description-gap` | `4px` | `margin-block-start` |
| `--c-section-description-line-height` | `20px` | `line-height` |
| `--c-section-description-size` | `13px` | `font-size` |
| `--c-section-divider-color` | `var(--c-sys-color-border-default)` | `border-block-start` |
| `--c-section-divider-width` | `var(--c-sys-surface-card-border-width)` | `border`, `border-block-start`, `border-radius` |
| `--c-section-header-gap` | `16px` | `margin-block-start` |
| `--c-section-heading-gap` | `16px` | `margin-inline-start` |
| `--c-section-heading-size-step` | `1px` | `font-size`, `line-height` |
| `--c-section-marker-gap` | `12px` | `padding-inline-end`, `padding-inline-start`, `row-gap` |
| `--c-section-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--c-section-marker-border-radius` | `2px` | `border-radius` |
| `--c-section-marker-width` | `3px` | `border-inline-start`, `padding-inline-start`, `width` |
| `--c-section-outline-color` | `var(--c-sys-color-border-default)` | `border` |
| `--c-section-size-lg-card-padding` | `20px` | `padding` |
| `--c-section-size-lg-header-gap` | `20px` | `margin-block-start` |
| `--c-section-size-lg-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--c-section-size-lg-title-line-height` | `28px` | `line-height` |
| `--c-section-size-lg-title-size` | `16px` | `font-size` |
| `--c-section-size-sm-card-padding` | `12px` | `padding` |
| `--c-section-size-sm-header-gap` | `12px` | `margin-block-start` |
| `--c-section-size-sm-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--c-section-size-sm-title-line-height` | `20px` | `line-height` |
| `--c-section-size-sm-title-size` | `16px` | `font-size` |
| `--c-section-size-xl-card-padding` | `24px` | `padding` |
| `--c-section-size-xl-header-gap` | `24px` | `margin-block-start` |
| `--c-section-size-xl-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--c-section-size-xl-title-line-height` | `32px` | `line-height` |
| `--c-section-size-xl-title-size` | `16px` | `font-size` |
| `--c-section-size-xs-card-padding` | `8px` | `padding` |
| `--c-section-size-xs-header-gap` | `8px` | `margin-block-start` |
| `--c-section-size-xs-marker-height` | `calc(100% - 1lh + 1em)` | `height` |
| `--c-section-size-xs-title-line-height` | `18px` | `line-height` |
| `--c-section-size-xs-title-size` | `16px` | `font-size` |
| `--c-section-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-section-title-line-height` | `24px` | `line-height` |
| `--c-section-title-size` | `16px` | `font-size` |
| `--c-section-title-weight` | `600` | `font-weight` |
| `--c-section-tonal-background-color` | `color-mix(in srgb, var(--c-sys-color-surface-muted) 60%, var(--c-section-card-background-color))` | `background-color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-section-accent-color: var(--c-sys-color-action-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
