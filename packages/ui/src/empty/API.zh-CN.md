## API

从 `@cedar-design/ui-react/empty` 导入 `Empty`、`EmptyProps`、`EmptyImageSize` 和 `EmptyInstance`，从 `@cedar-design/ui-react/empty/style` 导入样式。

当 `Empty` 未设置自定义 `image`、`imageUrl`、`description`、`children` 或 `extra` 时，外层 Cedar `ConfigProvider` 可通过 `renderEmpty` 提供统一的空状态节点。

### Empty Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `description` | 空状态文本描述；未传且无 `children` 时使用组件库当前语言包的默认空态文案。 | `string` | - |
| `showDescription` | 控制描述文字区域是否可见。 | `boolean` | `true` |
| `imageUrl` | 自定义空状态图片网址；同时传入 `image` 节点时以 `image` 优先。 | `string` | - |
| `alt` | 使用 `imageUrl` 渲染图片时的替代文本。 | `string` | `""` |
| `imageSize` | 图像区域尺寸，支持 `'xs'`–`'xl'` 预设尺寸、像素数字或 CSS 长度。 | `EmptyImageSize`（`ComponentSize \| number \| string`） | `'md'` |
| `showIcon` | 控制顶部图标或图像区域是否显示。 | `boolean` | `true` |

### Empty Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义富文本或节点形式的描述内容，优先级高于 `description`。 |
| `image` | `ReactNode` | 自定义图像或 SVG 图标节点，优先级高于 `imageUrl` 与内置默认图标。 |
| `extra` | `ReactNode` | 底部后续操作区（如刷新列表、清除筛选按钮）；隐藏描述或图标时，该操作区仍然保持可用。 |

### Empty Methods

`ref`（类型 `EmptyInstance`，即 `HTMLDivElement`）指向空状态根 `div` 元素。

## Types

```ts
import {
  Empty,
  type EmptyImageSize,
  type EmptyInstance,
  type EmptyProps,
} from '@cedar-design/ui-react'
```

```ts
export type EmptyImageSize = ComponentSize | number | string
export type EmptyInstance = HTMLDivElement
```

## CSS Variables

描述是文字，必须按文本对比度检查；装饰图标可以更弱。自定义图片或插槽可能有自己的颜色，不会被 `icon-color` 强制重染。尺寸与间距按桌面／移动布局分别维护，但同名变量职责一致。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-empty-description-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-empty-description-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-empty-description-line-height` | `var(--c-line-height)` | `line-height` |
| `--c-empty-extra-margin-top` | `var(--c-spacing-5)` | `margin-top` |
| `--c-empty-icon-color` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-empty-image-margin-bottom` | `var(--c-sys-space-2)` | `margin-bottom` |
| `--c-empty-padding` | `var(--c-spacing-5) 0` | `padding` |
| `--c-empty-size-lg` | `var(--c-size-35)` | `font-size`, `height`, `width` |
| `--c-empty-size-md` | `var(--c-size-25)` | `font-size`, `height`, `width` |
| `--c-empty-size-sm` | `var(--c-size-20)` | `font-size`, `height`, `width` |
| `--c-empty-size-xl` | `var(--c-size-45)` | `font-size`, `height`, `width` |
| `--c-empty-size-xs` | `var(--c-size-15)` | `font-size`, `height`, `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-empty-description-color: var(--c-sys-color-content-tertiary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
