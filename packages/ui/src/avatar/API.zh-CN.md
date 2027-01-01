## API

从 `@cedar-design/ui-react/avatar` 导入 `Avatar`、`AvatarGroup` 及对应类型，从 `@cedar-design/ui-react/avatar/style` 导入样式。

### Avatar Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `imageUrl` | 主头像图片地址（保持纯字符串；切换地址后会重新计算图片加载状态，若使用 `resolveUrl` 可省略初始 `imageUrl` 由其按需获取）。 | `string` | - |
| `resolveUrl` | 私有对象存储（OSS / S3 / MinIO 临时签名或仅存 `fileKey`）动态解析与 403 单次刷新地址的纯函数属性，接收 `{ src }`：无初始 `imageUrl` 时在挂载（开启 `lazy` 时在进入视口后通过 `IntersectionObserver`）按需解析并保持加载占位；已有短期 `imageUrl` 时首屏直出，仅在 `<img>` 加载失败时单次重签恢复，仍失败才进入错误态并触发 `onError`。 | `(context: { src?: string }) => string \| undefined \| Promise<string \| undefined>` | - |
| `alt` | 图片替代文本。 | `string` | `""` |
| `objectFit` | 图片填充方式。 | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` |
| `lazy` | 是否启用视口外图片的延迟加载。 | `boolean` | `false` |
| `loading` | 主图片加载期间展示的占位图片地址；未提供时可回退显示 `children`。 | `string` | - |
| `error` | 主图片加载失败时展示的回退图片地址；也可使用 `errorContent` 提供节点回退。 | `string` | - |
| `shape` | 头像形状，在 `AvatarGroup` 内未显式指定时可继承组设置。 | `'circle' \| 'square'` | `'circle'` |
| `size` | 头像宽高；数字按像素（`px`）处理，字符串按 CSS 长度处理。可从 `AvatarGroup` 继承。 | `number \| string` | - |
| `autoFixFontSize` | 是否自动缩放过长的文字缩写以适应头像宽度，可从 `AvatarGroup` 继承。 | `boolean` | `true` |
| `color` | 头像背景色。 | `string` | - |
| `bordered` | 是否显示描边。 | `boolean` | `false` |
| `borderColor` | 自定义描边颜色。 | `string` | - |
| `hoverable` | 是否启用悬停放大效果。 | `boolean` | `false` |
| `triggerType` | 交互入口展示形式（按钮式或遮罩式）。使用装饰图标时可通过 `Enter` 或空格键激活头像；若内嵌了独立交互控件，则由该控件自行处理键盘操作。 | `'button' \| 'overlay'` | `'button'` |
| `triggerIconStyle` | 交互图标容器的自定义样式。 | `CSSProperties` | - |
| `triggerAriaLabel` | 交互入口的可访问名称。 | `string` | - |

### Avatar Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 未设置 `imageUrl` 时展示文字缩写或自定义图像；设置 `imageUrl` 时也可在加载期间作为占位内容。 |
| `errorContent` | `ReactNode` | 主图片加载失败且未使用 `error` 图片地址时的自定义回退节点。 |
| `triggerIcon` | `ReactNode` | 按钮式或遮罩式交互入口中展示的图标或控件节点。 |

### Avatar Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onLoad` | `() => void` | 主图片加载成功时触发。React 水合前已加载完成的图片也会报告一次成功。 |
| `onError` | `() => void` | 主图片加载失败（含 `resolveUrl` 单次刷新后仍无法恢复）时触发。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 处理头像及其实际 DOM 子树中的点击事件；通过 Portal 渲染到外部容器的操作可独立处理自身事件。 |
| `onKeyDown` | `(event: KeyboardEvent<HTMLDivElement>) => void` | 处理头像及其实际 DOM 子树中的键盘按键事件；装饰性交互入口支持 `Enter` 和空格键触发点击。 |

### Avatar Methods

`ref`（类型 `AvatarInstance`，即 `HTMLDivElement`）指向头像根 `div` 元素。

### AvatarGroup Props

可通过 `AvatarGroup` 或 `Avatar.Group` 将多个头像组合展示，并为子头像提供可覆盖的默认外观配置。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `shape` | 组内子头像统一继承的默认形状。 | `'circle' \| 'square'` | `'circle'` |
| `size` | 组内子头像统一继承的宽高尺寸；数字按 `px` 处理，字符串按 CSS 长度处理。 | `number \| string` | - |
| `autoFixFontSize` | 组内子头像是否默认开启文字自动缩放。 | `boolean` | `true` |
| `maxCount` | 最多直接显示的头像数量；`0` 表示不限制，超出部分收敛至 `+N` 汇总头像与浮层。 | `number` | `0` |
| `maxStyle` | 溢出数量汇总头像（`+N`）的自定义样式。 | `CSSProperties` | - |
| `maxPopoverProps` | 溢出头像汇总 `Popover` 弹层的透传属性。 | `Omit<PopoverProps, 'children' \| 'content' \| 'renderReference'>` | - |
| `offset` | 组内相邻头像的重叠偏移量。 | `number \| string` | - |
| `vertical` | 是否改为纵向堆叠排列。 | `boolean` | `false` |
| `zIndexAscend` | 头像层级（`z-index`）是否按排列顺序递增。 | `boolean` | `false` |

### AvatarGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 组内 `Avatar` 子元素列表（支持穿透 `Fragment` 提取子项）。 |

### AvatarGroup Methods

`ref`（类型 `AvatarGroupInstance`，即 `HTMLDivElement`）指向头像组根 `div` 元素。

## Types

```ts
import {
  avatarObjectFits,
  AvatarGroup,
  Avatar,
  type AvatarGroupInstance,
  type AvatarGroupProps,
  type AvatarInstance,
  type AvatarProps,
  type AvatarShape,
} from '@cedar-design/ui-react'
```

```ts
export type AvatarInstance = HTMLDivElement
export type AvatarGroupInstance = HTMLDivElement
```

## CSS Variables

文字、汇总数量和按钮式触发图标默认使用主要内容色；描边跟随容器表面；只有深色交互遮罩上的图标使用 `content-on-dark`。头像背景的 `fill-4`、按钮背景与 hover 阶梯、黑色半透明遮罩保留为组件视觉值。使用 `color` 属性覆盖头像背景时，应同步检查文字对比度，必要时覆盖 `text-color`。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-avatar-background-color` | `var(--c-sys-color-fill-strong)` | `background-color` |
| `--c-avatar-border-color` | `var(--c-sys-color-surface-default)` | `border` |
| `--c-avatar-border-width` | `2px` | `border` |
| `--c-avatar-circle-border-radius` | `50%` | `border-radius` |
| `--c-avatar-font-size-max-count` | `20px` | `font-size` |
| `--c-avatar-font-size-text` | `20px` | `font-size` |
| `--c-avatar-font-weight-text` | `500` | `font-weight` |
| `--c-avatar-group-item-border` | `var(--c-sys-color-surface-default)` | `border` |
| `--c-avatar-group-item-border-width` | `2px` | `border` |
| `--c-avatar-group-offset` | `-10px` | `margin-block-start`, `margin-inline-start` |
| `--c-avatar-group-popover-item-spacing` | `8px` | `gap` |
| `--c-avatar-hover-transform` | `scale(1.1)` | `transform` |
| `--c-avatar-max-count-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-avatar-motion-duration` | `0.2s` | `transition` |
| `--c-avatar-size-default` | `40px` | `height`, `width` |
| `--c-avatar-size-trigger-button` | `20px` | `height`, `width` |
| `--c-avatar-size-trigger-icon` | `12px` | `font-size` |
| `--c-avatar-spacing-trigger-button-bottom` | `4px` | `bottom` |
| `--c-avatar-spacing-trigger-button-right` | `4px` | `inset-inline-end` |
| `--c-avatar-square-border-radius` | `4px` | `border-radius` |
| `--c-avatar-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-avatar-text-padding-inline` | `4px` | `padding-inline` |
| `--c-avatar-trigger-button-background-color` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-avatar-trigger-button-background-color-hover` | `var(--c-sys-color-fill-default)` | `background-color` |
| `--c-avatar-trigger-button-border-radius` | `50%` | `border-radius` |
| `--c-avatar-trigger-icon-button` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-avatar-trigger-overlay-background-color` | `color-mix(in srgb, var(--c-color-black) 60%, transparent)` | `background-color` |
| `--c-avatar-trigger-overlay-font-size` | `16px` | `font-size` |
| `--c-avatar-trigger-overlay-icon` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-avatar-z-index-overlay` | `0` | `z-index` |
| `--c-avatar-z-index-overlay-hover` | `2` | `z-index` |
| `--c-avatar-z-index-trigger` | `1` | `z-index` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-avatar-border-color: var(--c-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 减少动态效果

内置 CSS 过渡遵循 `prefers-reduced-motion: reduce`。关闭过渡不改变最终显隐、选中／展开状态及事件语义；插槽内自定义动画由应用自行控制。
