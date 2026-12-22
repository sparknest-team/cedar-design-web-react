## API

从 `@cedar-design/ui-react/image` 导入 `Image`、`ImagePreview`、`ImagePreviewGroup`、`previewImage` 及相关类型。样式入口为 `@cedar-design/ui-react/image/style`。

### Image Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `src` | 缩略图图片地址。 | `string` | - |
| `previewSrc` | 打开大图预览时加载的高清预览图地址；省略时回退使用 `src`。 | `string` | - |
| `fallbackSrc` | 主缩略图加载失败时切换加载的回退图片地址。 | `string` | - |
| `alt` | 图片无障碍替代描述文本。 | `string` | - |
| `width` | 缩略图容器宽度。 | `string \| number` | - |
| `height` | 缩略图容器高度。 | `string \| number` | - |
| `objectFit` | 图像裁切与填充模式。 | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'fill'` |
| `objectPosition` | CSS `object-position`，控制图像内容在图片盒内的对齐位置。 | `string` | `'50% 50%'` |
| `radius` | 图片圆角大小。 | `string \| number` | `0` |
| `lazy` | 是否启用视口外图片的懒加载。 | `boolean` | `false` |
| `imgProps` | 透传给底层缩略图原生 `img` 元素的属性。 | `ImgHTMLAttributes<HTMLImageElement>` | - |
| `description` | 图片底部说明文字。 | `string` | - |
| `loadDescription` | 图片加载期间展示的提示说明文案。 | `string` | - |
| `hideFooter` | 是否隐藏底部说明与附加区域；设为 `'never'` 时始终保留底栏。 | `boolean \| 'never'` | `false` |
| `footerPosition` | 底部说明区域位于图片盒内部（`'inner'`）或外部下方（`'outer'`）。 | `'inner' \| 'outer'` | `'inner'` |
| `footerClass` | 底部说明栏附加类名。 | `PopupClassValue` | - |
| `showLoader` | 加载期间是否显示内置加载动画。 | `boolean` | `false` |
| `ripple` | 可预览缩略图点击时是否开启水波纹反馈。 | `boolean` | `false` |
| `block` | 容器是否按块级布局展示。 | `boolean` | `true` |
| `previewDisabled` | 是否禁用点击打开大图预览。 | `boolean` | `false` |
| `open` | 单图独立预览时的受控可见状态。 | `boolean` | - |
| `defaultOpen` | 单图独立预览时的非受控初始可见状态。 | `boolean` | `false` |
| `popupContainer` | 大图预览浮层的挂载目标容器。 | `PopupContainer` | - |
| `previewedImgProps` | 透传给预览大图原生 `img` 元素的属性。 | `ImgHTMLAttributes<HTMLImageElement>` | - |
| `previewProps` | 透传给内置 `ImagePreview` 的额外查看器配置。 | `Partial<ImagePreviewProps>` | - |

### Image Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `placeholder` | `ReactNode` | 图片加载完成前展示的自定义占位节点。 |
| `loader` | `ReactNode` | 自定义加载中指示节点。 |
| `error` | `ReactNode` | 图片加载失败时的自定义错误态内容。 |
| `errorIcon` | `ReactNode` | 默认错误态中的自定义图标节点。 |
| `extra` | `ReactNode` | 缩略图底部栏右侧附加操作内容。 |
| `previewActions` | `ReactNode` | 单图预览工具栏末尾追加的自定义操作节点。 |

### Image Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 单图独立预览弹层请求打开或关闭时触发。 |
| `onLoad` | `(event: SyntheticEvent<HTMLImageElement>) => void` | 缩略图加载成功时触发。 |
| `onError` | `(event: SyntheticEvent<HTMLImageElement>) => void` | 缩略图加载失败时触发。 |

### Image Methods

通过 `ref`（类型 `ImageInstance`）调用实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `showPreview` | `() => void` | 以编程方式触发当前缩略图的预览打开请求。 |

### ImagePreview Props

可从 `image` 子入口导入 `ImagePreview`，或通过 `Image.Preview` 使用单图预览组件。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `src` | 预览展示的图片地址。 | `string` | - |
| `open` | 受控可见状态。 | `boolean` | - |
| `defaultOpen` | 非受控初始可见状态。 | `boolean` | `false` |
| `popupContainer` | 预览浮层的挂载目标容器，支持选择器、元素或 `false`（原地挂载）。 | `PopupContainer` | - |
| `interaction` | 预览手势与工具栏交互模式。 | `'auto' \| 'touch' \| 'desktop'` | `'auto'` |
| `showToolbar` | 是否显示底部操作工具栏。 | `boolean` | `true` |
| `actionsLayout` | 自定义工具栏内置按钮的展示项与排列顺序。 | `ImagePreviewActionName[]` | - |
| `defaultScale` | 打开预览时的初始缩放倍率（正数）。 | `number` | `1` |
| `minScale` | 最小允许缩放倍率（正数）。 | `number` | `0.5` |
| `maxScale` | 最大允许缩放倍率（正数）。 | `number` | `8` |
| `scaleStep` | 每次放大或缩小的步进倍率（正数）。 | `number` | `0.5` |
| `wheelZoom` | 是否允许通过鼠标滚轮缩放图片。 | `boolean` | - |
| `keyboard` | 是否启用键盘快捷键控制。 | `boolean` | - |
| `draggable` | 是否允许指针拖动平移图片。 | `boolean` | `true` |
| `keepDragOffset` | 缩放还原或切图时是否保留当前拖拽偏移。 | `boolean` | `false` |
| `imagePreventDefault` | 是否阻止预览图片上的浏览器默认事件行为。 | `boolean` | `false` |
| `lockScroll` | 预览打开期间是否锁定页面背景滚动。 | `boolean` | `true` |
| `closable` | 是否显示右上角关闭按钮。 | `boolean` | `true` |
| `escToClose` | 按下 `Escape` 键是否关闭预览。 | `boolean` | `true` |
| `overlayClosable` | 点击遮罩背景空白区是否关闭预览。 | `boolean` | `true` |
| `previewedImgProps` | 附加到预览舞台原生 `img` 元素的属性。 | `ImgHTMLAttributes<HTMLImageElement>` | - |

### ImagePreview Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `image` | `(props: ImagePreviewImageSlotProps) => ReactNode` | 自定义预览舞台中的图像节点，接收变换状态与 `src`、`previewedImgProps`。 |
| `actions` | `ReactNode` | 追加到预览工具栏内的自定义操作按钮。 |
| `closeIcon` | `ReactNode` | 自定义关闭按钮图标。 |
| `overlay` | `ReactNode` | 自定义背景遮罩节点。 |
| `extra` | `ReactNode` | 预览层内的自定义附加浮层内容。 |

### ImagePreview Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 预览可见状态请求变更时触发。 |
| `onOpen` | `() => void` | 预览开始打开时触发。 |
| `onOpened` | `() => void` | 预览入场过渡完成时触发。 |
| `onClose` | `() => void` | 预览开始关闭时触发。 |
| `onClosed` | `() => void` | 预览离场过渡完成时触发。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 打开期间按下 `Escape` 键时触发。 |
| `onPrev` | `() => void` | 触发“上一张”操作时调用。 |
| `onNext` | `() => void` | 触发“下一张”操作时调用。 |
| `onLongPress` | `() => void` | 触摸长按预览图像时触发。 |

### ImagePreview Methods

通过 `ref`（类型 `ImagePreviewInstance`）调用以下查看器控制方法；可见状态请求基于最新已提交的配置执行。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 请求打开预览弹层。 |
| `close` | `() => void` | 请求关闭预览弹层。 |
| `reset` | `() => void` | 重置缩放倍率、旋转角度与平移偏移。 |
| `zoomIn` | `() => void` | 按 `scaleStep` 放大一级。 |
| `zoomOut` | `() => void` | 按 `scaleStep` 缩小一级。 |
| `zoomTo` | `(value: number) => void` | 缩放到指定的目标倍率。 |
| `rotateLeft` | `() => void` | 逆时针旋转 90 度。 |
| `rotateRight` | `() => void` | 顺时针旋转 90 度。 |
| `toggleFullscreen` | `() => Promise<void> \| undefined` | 切换预览层浏览器全屏状态。 |

### ImagePreviewGroup Props

可通过 `ImagePreviewGroup` 或 `Image.PreviewGroup` 使用多图预览组。除下表分组属性外，还继承 `ImagePreview` 的缩放、工具栏、手势与弹层挂载属性。图片序号均从 `1` 开始计数；当 `images` 图源更新导致受控 `value` 越界时，预览组会展示最接近的可用图片并请求更新到该序号。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `images` | 显式传入预览图片地址列表；省略时按 DOM 顺序自动收集组内注册的 `Image` 缩略图。 | `readonly string[]` | - |
| `value` | 受控当前预览图序号（从 `1` 开始）。 | `number` | - |
| `defaultValue` | 非受控初始预览图序号（从 `1` 开始）。 | `number` | `1` |
| `loop` | 首尾图片之间是否允许循环翻页。 | `boolean` | `false` |
| `open` | 受控预览弹层打开状态。 | `boolean` | - |
| `defaultOpen` | 非受控初始打开状态。 | `boolean` | `false` |

### ImagePreviewGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 包裹在预览组内的 `Image` 缩略图及其他布局节点。 |
| `indicator` | `(info: { imageNumber: number; length: number }) => ReactNode` | 自定义页码指示器，接收当前图号（从 `1` 开始）与总张数。 |
| `actions` | `(info: { url: string \| undefined }) => ReactNode` | 自定义工具栏附加操作，接收当前图片 `url`。 |
| `extra` | `(info: { url: string \| undefined }) => ReactNode` | 自定义预览附加内容，接收当前图片 `url`。 |
| `closeIcon` | `ReactNode` | 自定义右上角关闭按钮图标。 |

### ImagePreviewGroup Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: number) => void` | 请求切换预览图片时先触发，接收目标图号（从 `1` 开始）。 |
| `onChange` | `(value: number, previous: number) => void` | 紧随 `onValueChange` 触发，接收目标图号与上一图号；在受控 `value` 尚未更新的连续切图请求中，`previous` 会跟随上一次请求的目标序号。 |
| `onOpenChange` | `(open: boolean) => void` | 预览组弹层请求打开或关闭时触发。 |
| `onLongPress` | `(imageNumber: number) => void` | 触摸长按预览图时触发，接收当前图号。 |

### ImagePreviewGroup Methods

通过 `ref`（类型 `ImagePreviewGroupInstance`）调用以下多图预览控制方法（同时包含 `ImagePreviewInstance` 的全部缩放、旋转与全屏方法）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `(imageNumber?: number) => void` | 打开预览组，可选直接定位到指定图号（从 `1` 开始）。 |
| `close` | `() => void` | 关闭预览组弹层。 |
| `prev` | `() => void` | 切换到上一张图片。 |
| `next` | `() => void` | 切换到下一张图片。 |
| `to` | `(imageNumber: number) => void` | 切换到指定图号（从 `1` 开始）。 |

### Image Service

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `Image.preview` | `(options: ImagePreviewUserOptions) => ImagePreviewExpose` | 在浏览器中命令式打开单图或多图预览（支持传图片 URL、URL 数组或完整 `ImagePreviewOptions`，多图支持相同的切图回调），返回与 `ImagePreviewGroupInstance` 一致的操作句柄。 |
| `previewImage` | `(options: ImagePreviewUserOptions) => ImagePreviewExpose` | 与 `Image.preview` 等价的独立函数导出。 |

## Types

```ts
import {
  ImagePreview,
  imagePreview,
  ImagePreviewFn,
  previewImage,
  ImagePreviewGroup,
  ImagePreviewAction,
  Image,
  type ImageFit,
  type ImageInstance,
  type ImageInteraction,
  type ImagePreviewActionInstance,
  type ImagePreviewActionName,
  type ImagePreviewActionProps,
  type ImagePreviewActionSlots,
  type ImagePreviewExpose,
  type ImagePreviewGroupInstance,
  type ImagePreviewGroupProps,
  type ImagePreviewGroupSlots,
  type ImagePreviewImageSlotProps,
  type ImagePreviewInstance,
  type ImagePreviewOptions,
  type ImagePreviewProps,
  type ImagePreviewSlots,
  type ImagePreviewUserOptions,
  type ImageProps,
  type ImageSlots,
} from '@cedar-design/ui-react'
```

```ts
export type ImageInteraction = "auto" | "touch" | "desktop"
export type ImagePreviewActionName = | "prev" | "next" | "fullScreen" | "rotateLeft" | "rotateRight" | "originalSize" | "zoomOut" | "zoomIn" | "download" | "close"
export type ImagePreviewActionInstance = HTMLButtonElement
export type ImageFit = "fill" | "contain" | "cover" | "none" | "scale-down"
export type ImagePreviewUserOptions = ImagePreviewOptions | string | readonly string[]
```

## FAQ

### 关于 `ImagePreview` 的属性说明

1. **键盘快捷键 `keyboard`**：设为 `true` 后启用预览键盘快捷键，与 `actionsLayout` 无关；`Escape` 关闭行为由 `escToClose` 控制。
   - `Escape`：关闭预览
   - `ArrowLeft`：切换至上一张图片
   - `ArrowRight`：切换至下一张图片
   - `ArrowUp`：放大图片
   - `ArrowDown`：缩小图片
   - `Space`：还原至原始大小
2. **默认缩放比例 `defaultScale`**：定义打开预览时的初始缩放倍率。例如设为 `1.5` 时，图片默认按原始尺寸的 1.5 倍展示。
3. **缩放步进 `scaleStep`**：控制鼠标滚轮、双击以及工具栏按钮每次放大或缩小的倍率增量。

### 图片预览组序号与样式透传

`ImagePreviewGroup` 的 `value` 与 `defaultValue` 均从 **`1`** 开始计数，`1` 表示第 1 张图片。实例 `ref` 上的 `open(imageNumber = 1)` 与 `to(imageNumber)` 接收相同的从 `1` 开始的序号，无效或非整数序号会被忽略；开启 `loop` 循环翻页时，`prev()` 与 `next()` 在首尾边界同样按同一序号规则切换。切图请求先触发 `onValueChange(imageNumber)`，随后触发 `onChange(imageNumber, previousImageNumber)`；外部直接更新受控 `value` 属性不会补发 `onChange`。触摸长按触发 `onLongPress(imageNumber)`，`indicator` 渲染属性接收 `{ imageNumber, length }`，组件内部图源数组下标仍从 `0` 开始。

`Image` 根属性 `className`、`style` 作用于外层缩略图容器；若需为底层缩略图原生 `<img>` 设置类名或内联样式，请通过 `imgProps={{ className, style }}` 传入（大图预览舞台中的 `<img>` 则通过 `previewedImgProps` 传入）。预览弹层的 `onOpenChange` 是状态变更通知回调，每次可见状态切换请求触发一次，回调返回 `Promise` 不会控制加载等待态。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-image-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-image-description-footer-inner-text-color` | `var(--c-color-white)` | `color` |
| `--c-image-description-footer-outer-text-color` | `var(--c-color-neutral-6)` | `color` |
| `--c-image-error-background-color` | `var(--c-color-neutral-1)` | `background-color` |
| `--c-image-error-text-color` | `var(--c-color-neutral-4)` | `color` |
| `--c-image-font-size-description` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-image-font-size-error-icon` | `60px` | `height`, `width` |
| `--c-image-font-size-error-text` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-image-font-size-loader-spin` | `32px` | `font-size` |
| `--c-image-font-size-loader-spin-text` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-image-font-size-title` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-image-font-weight-title` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-image-footer-inner-background-color` | `linear-gradient(360deg, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0) 100%)` | `background` |
| `--c-image-footer-inner-text-color` | `var(--c-color-white)` | `color` |
| `--c-image-footer-outer-text-color` | `var(--c-color-neutral-8)` | `color` |
| `--c-image-line-height-error-text` | `1.6667` | `line-height` |
| `--c-image-loader-background-color` | `var(--c-color-neutral-1)` | `background-color` |
| `--c-image-loader-spin-text-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-image-loader-spin-text-text-color` | `var(--c-color-neutral-6)` | `color` |
| `--c-image-padding-footer-inner-horizontal` | `16px` | `padding` |
| `--c-image-padding-footer-inner-vertical` | `9px` | `padding` |
| `--c-image-preview-arrow-background-color` | `rgba(255, 255, 255, 0.3)` | `background-color` |
| `--c-image-preview-arrow-background-color-disabled` | `rgba(255, 255, 255, 0.2)` | `background-color` |
| `--c-image-preview-arrow-background-color-hover` | `rgba(255, 255, 255, 0.5)` | `background-color` |
| `--c-image-preview-arrow-font-size` | `var(--c-size-4)` | `font-size` |
| `--c-image-preview-arrow-icon-color` | `var(--c-color-white)` | `color` |
| `--c-image-preview-arrow-icon-color-disabled` | `rgba(255, 255, 255, 0.3)` | `color` |
| `--c-image-preview-arrow-position` | `var(--c-sys-space-7)` | `inset-inline-end`, `inset-inline-start` |
| `--c-image-preview-arrow-size` | `var(--c-size-8)` | `height`, `width` |
| `--c-image-preview-border-radius-action` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-image-preview-border-radius-loading` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-image-preview-border-radius-toolbar` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-image-preview-color-action-background-color` | `transparent` | `background-color` |
| `--c-image-preview-color-action-disabled-background-color` | `transparent` | `background-color` |
| `--c-image-preview-color-action-disabled-text` | `var(--c-color-text-4)` | `color` |
| `--c-image-preview-color-action-hover-background-color` | `var(--c-color-neutral-2)` | `background-color` |
| `--c-image-preview-color-action-hover-text` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-image-preview-color-action-text` | `var(--c-color-neutral-8)` | `color` |
| `--c-image-preview-color-close-btn-background-color` | `rgba(0, 0, 0, 0.5)` | `background` |
| `--c-image-preview-color-close-btn-text` | `var(--c-color-white)` | `color` |
| `--c-image-preview-color-loading-background-color` | `#232324` | `background-color` |
| `--c-image-preview-color-loading-text` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-image-preview-color-scale-value-text` | `var(--c-color-white)` | `color` |
| `--c-image-preview-color-toolbar-background-color` | `var(--c-color-bg-2)` | `background-color` |
| `--c-image-preview-font-size-action` | `14px` | `font-size` |
| `--c-image-preview-font-size-loading` | `18px` | `font-size` |
| `--c-image-preview-margin-action-right` | `var(--c-spacing-none)` | `margin-inline-end` |
| `--c-image-preview-overlay-background-color` | `var(--c-color-overlay-bg)` | `background-color` |
| `--c-image-preview-padding-action-content` | `13px` | `padding` |
| `--c-image-preview-position-close-btn-right` | `36px` | `inset-inline-end` |
| `--c-image-preview-position-close-btn-top` | `36px` | `top` |
| `--c-image-preview-position-toolbar-bottom` | `46px` | `bottom` |
| `--c-image-preview-size-close-btn-width` | `32px` | `height`, `line-height`, `width` |
| `--c-image-preview-size-close-icon` | `14px` | `font-size` |
| `--c-image-preview-size-loading-height` | `48px` | `height` |
| `--c-image-preview-size-loading-width` | `48px` | `width` |
| `--c-image-preview-spacing-loading-padding` | `var(--c-spacing-5)` | `padding` |
| `--c-image-preview-spacing-toolbar-horizontal` | `var(--c-sys-space-6)` | `padding` |
| `--c-image-preview-spacing-toolbar-vertical` | `var(--c-sys-space-2)` | `padding` |
| `--c-image-spacing-actions-left` | `var(--c-sys-space-5)` | `padding-inline-start` |
| `--c-image-spacing-error-padding` | `var(--c-sys-space-6)` | `padding` |
| `--c-image-spacing-footer-top` | `var(--c-sys-space-2)` | `margin-top` |
| `--c-image-title-text-color-footer-inner` | `var(--c-color-white)` | `color` |
| `--c-image-title-text-color-footer-outer` | `var(--c-color-text-1)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-image-border-radius: var(--c-sys-radius-sm);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 样式定制

预览组箭头字号由 `--c-image-preview-arrow-font-size` 控制。使用 preview-color-action-*、preview-padding-action-content 定制预览工具栏，footer 变量定制底栏。错误／加载层填满图片，不另加100px最小高度。缩放与轨道过渡消费 system motion，reduced-motion 时关闭。
