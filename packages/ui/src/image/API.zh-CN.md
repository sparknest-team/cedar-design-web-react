## API

从 `@cedar-design/ui-react/image` 导入 `Image`、`ImagePreview`、`ImagePreviewGroup`、`previewImage` 及相关类型。样式入口为 `@cedar-design/ui-react/image/style`。

### Image Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `src` | 缩略图图片地址（始终保持纯字符串；若配合 `resolveUrl` 使用私有存储签名，可省略初始 `src` 由 `resolveUrl` 按需获取，或在传入短期 `src` 时首屏直出、403 过期失败时自动单次重签）。 | `string` | - |
| `previewSrc` | 打开大图预览时加载的高清预览图地址；省略时回退使用解析后的缩略图地址或 `src`。 | `string` | - |
| `fallbackSrc` | 主缩略图（及 `resolveUrl` 单次刷新重试后仍失败时）切换加载的回退图片地址。 | `string` | - |
| `resolveUrl` | 动态解析或刷新图片地址的纯函数属性（接收 `{ src, action }`，`action` 区分 `'thumbnail' \| 'preview' \| 'download'`），适用于 OSS / S3 / MinIO 临时签名 URL 或仅存 `fileKey` 的私有对象存储。 | `(context: { src?: string; action: 'thumbnail' \| 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `beforeDownload` | 内置预览工具栏点击下载前的前置异步守卫；等待 `Promise` 期间自动禁用下载按钮防重，返回 `false` 或拒绝 `Promise` 时终止内置 `<a>` 下载且不触发 `onDownload`（便于自定义 `fetch` Blob / JSBridge 下载接管）。 | `(context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - |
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
| `onError` | `(event: SyntheticEvent<HTMLImageElement>) => void` | 缩略图最终加载失败（含 `resolveUrl` 单次重签后仍无法恢复）时触发。 |
| `onDownload` | `(context: { url: string \| undefined }) => void` | 单图或预览组中该图片通过内置下载动作完成触发后的纯通知事件（不读取返回值，专供状态同步与无损下载埋点；`beforeDownload` 否决时不触发）。 |

### Image Methods

通过 `ref`（类型 `ImageInstance`）调用实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `showPreview` | `() => void` | 以编程方式触发当前缩略图的预览打开请求。 |

### ImagePreview Props

可从 `image` 子入口导入 `ImagePreview`，或通过 `Image.Preview` 使用单图预览组件。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `src` | 预览展示的图片地址（纯字符串；配合 `resolveUrl` 时可省略并在打开时实时获取）。 | `string` | - |
| `resolveUrl` | 动态解析或刷新预览与下载图片地址的纯函数属性（接收 `{ src, action }`，`action` 为 `'preview' \| 'download'`）；打开预览时按 `'preview'` 解析（弹窗反复开关期间自动复用已解析地址，仅在预览图 403 加载失败时自动单次重试换签），点击下载时按 `'download'` 实时换签。 | `(context: { src?: string; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `beforeDownload` | 点击工具栏内置下载按钮前的前置异步守卫；`Promise` 等待期间自动锁定禁用下载按钮防止连点，返回 `false` 或拒绝时中止默认下载且不触发 `onDownload`。 | `(context: { url: string \| undefined }) => boolean \| void \| Promise<boolean \| void>` | - |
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
| `onDownload` | `(context: { url: string \| undefined }) => void` | 内置下载动作执行完成后的纯通知事件，携带实际下载的 `{ url }`（供无损埋点；`beforeDownload` 返回 `false` 或抛错时不触发）。 |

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

可通过 `ImagePreviewGroup` 或 `Image.PreviewGroup` 使用多图预览组。除下表分组属性外，还继承 `ImagePreview` 的缩放、工具栏、手势与弹层挂载属性。图片索引均从 `0` 开始计数（内置页码文本仍按人类阅读习惯展示 `{index + 1} / {length}`）；当 `images` 图源更新导致受控 `value` 越界时，预览组会展示最接近的可用图片并请求更新到该索引。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `images` | 显式传入预览图片地址列表；省略时按 DOM 顺序自动收集组内注册的 `Image` 缩略图。 | `readonly string[]` | - |
| `value` | 受控当前预览图索引（从 `0` 开始）。 | `number` | - |
| `defaultValue` | 非受控初始预览图索引（从 `0` 开始）。 | `number` | `0` |
| `loop` | 首尾图片之间是否允许循环翻页。 | `boolean` | `false` |
| `open` | 受控预览弹层打开状态。 | `boolean` | - |
| `defaultOpen` | 非受控初始打开状态。 | `boolean` | `false` |
| `resolveUrl` | 分组级动态地址解析函数，接收 `{ src, index, action }`（`index` 从 `0` 开始，`action` 为 `'preview' \| 'download'`）；若组内对应位置的子 `Image` 已声明自身 `resolveUrl`，优先调用子项 `resolveUrl`，否则回退调用组级 `resolveUrl`。 | `(context: { src?: string; index: number; action: 'preview' \| 'download' }) => string \| undefined \| Promise<string \| undefined>` | - |
| `beforeDownload` | 分组级下载前置异步守卫，接收 `{ url, index }`（`index` 从 `0` 开始）；子 `Image` 声明了自身 `beforeDownload` 时优先使用子项守卫，返回 `false` 或拒绝时终止内置下载且不触发 `onDownload`。 | `(context: { url: string \| undefined; index: number }) => boolean \| void \| Promise<boolean \| void>` | - |

### ImagePreviewGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 包裹在预览组内的 `Image` 缩略图及其他布局节点。 |
| `indicator` | `(info: { index: number; length: number }) => ReactNode` | 自定义页码指示器，接收当前图片索引（从 `0` 开始）与总张数。 |
| `actions` | `(info: { url: string \| undefined; index: number }) => ReactNode` | 自定义工具栏附加操作，接收当前图片解析后的有效 `url` 与从 `0` 开始的 `index`。 |
| `extra` | `(info: { url: string \| undefined; index: number }) => ReactNode` | 自定义预览附加内容，接收当前图片解析后的有效 `url` 与从 `0` 开始的 `index`。 |
| `closeIcon` | `ReactNode` | 自定义右上角关闭按钮图标。 |

### ImagePreviewGroup Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(index: number, previousIndex: number) => void` | 紧随 `onChange` 触发，接收目标图片索引与上一图片索引；在受控 `value` 尚未更新的连续切图请求中，`previousIndex` 会跟随上一次请求的目标索引。 |
| `onOpenChange` | `(open: boolean) => void` | 预览组弹层请求打开或关闭时触发。 |
| `onLongPress` | `(index: number) => void` | 触摸长按预览图时触发，接收当前图片索引（从 `0` 开始）。 |
| `onDownload` | `(context: { url: string \| undefined; index: number }) => void` | 当前图片通过工具栏下载完成后的纯通知事件，接收 `{ url, index }`（`index` 从 `0` 开始；若对应子 `Image` 也绑定了 `onDownload`，两者都会收到通知）。 |

### ImagePreviewGroup Methods

通过 `ref`（类型 `ImagePreviewGroupInstance`）调用以下多图预览控制方法（同时包含 `ImagePreviewInstance` 的全部缩放、旋转与全屏方法）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `(index?: number) => void` | 打开预览组，可选直接定位到指定图片索引（从 `0` 开始，默认 `0`）。 |
| `close` | `() => void` | 关闭预览组弹层。 |
| `prev` | `() => void` | 切换到上一张图片。 |
| `next` | `() => void` | 切换到下一张图片。 |
| `to` | `(index: number) => void` | 切换到指定图片索引（从 `0` 开始）。 |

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
  type ImageInstance,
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
export type ImagePreviewActionName = | "prev" | "next" | "fullScreen" | "rotateLeft" | "rotateRight" | "originalSize" | "zoomOut" | "zoomIn" | "download" | "close"
export type ImagePreviewActionInstance = HTMLButtonElement
export type ImagePreviewUserOptions = ImagePreviewOptions | string | readonly string[]
```

## FAQ

### 私有对象存储动态签名（`resolveUrl`）与下载守卫（`beforeDownload` / `onDownload`）

针对私有 OSS / S3 / MinIO 临时签名链接或业务数据仅保存 `fileKey` 的场景，`Image`、`ImagePreview`、`ImagePreviewGroup` 与 `previewImage` 严格区分「纯数据地址」「按需地址解析」「前置异步拦截」与「事后纯通知事件」：

1. **保持 `src` / `previewSrc` 数据纯净**：`src` 与 `previewSrc` 始终为纯字符串（`string | undefined`），无需往表单或列表 JSON 数据中混入函数。
2. **`resolveUrl` 分场景按需换签、存活期自动复用与 403 单次自愈**：
   - **已有初始短期 `src`**：缩略图首屏直接使用 `src` 渲染（零额外请求）；仅当签名过期导致 `<img>` 加载失败（如 HTTP 403）时，自动调用一次 `resolveUrl({ src, action: 'thumbnail' })` 换取新签名重新加载，仍失败才回退 `fallbackSrc` 或进入错误态。
   - **无初始 `src`（仅存 `fileKey`）**：缩略图在挂载时（开启 `lazy` 时在进入视口后通过 `IntersectionObserver`）调用 `resolveUrl({ src: undefined, action: 'thumbnail' })`，解析完成前保持加载占位。
   - **大图预览复用与下载分流签名**：打开预览时通过 `action: 'preview'` 获取高清无水印预览签名，在查看器存活及预览弹窗反复开关期间自动复用已解析地址（命中浏览器图片缓存），仅在预览图 `<img>` 加载失败（如 403 过期）时自动单次重调 `action: 'preview'` 刷新；点击工具栏下载按钮时通过 `action: 'download'` 实时换取带 `Content-Disposition: attachment` 的最新下载签名地址。
3. **`beforeDownload` 前置异步守卫、跨域下载限制与 `onDownload` 纯通知埋点分离**：
   - `beforeDownload` 支持返回 `boolean | void | Promise<boolean | void>`。等待 `Promise` 期间工具栏下载按钮自动进入 `disabled` 防重锁，防止用户重复连点；若用于鉴权校验未通过，或业务已通过 `fetch` Blob / 客户端 JSBridge 自定义接管下载，只需返回 `false`（或拒绝 `Promise`），组件即终止内置 `<a>` 下载且**不触发** `onDownload`。
   - **跨域 `<a download>` 浏览器限制避坑提示**：浏览器原生安全策略会忽略跨域 URL（且响应头未携带 `Content-Disposition: attachment`）上的 `<a download>` 属性而直接打开图片（内置下载已附带 `target="_blank"` 防止覆盖当前页）。若图片托管在跨域 OSS / CDN 且服务端未下发 `Content-Disposition: attachment`，请在 `beforeDownload` 中使用 `fetch(url)` 转 `Blob` + `URL.createObjectURL` 触发本地保存并返回 `false` 接管。
   - `onDownload` 作为纯事后通知回调，仅在内置下载真正执行后触发并传入最终 `{ url }`（分组与 `previewImage` 为 `{ url, index }`），不读取返回值，确保业务统计与审计埋点零误报、无损接入。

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

### 图片预览组索引与样式透传

`ImagePreviewGroup`（以及 `previewImage` 多图模式）的 `value` 与 `defaultValue` 均从 **`0`** 开始计数，`0` 表示第 1 张图片（内置指示器文本默认仍展示 `{index + 1} / {length}`）。实例 `ref` 上的 `open(index = 0)` 与 `to(index)` 接收相同的从 `0` 开始的整数索引，越界或非整数索引会被忽略；开启 `loop` 循环翻页时，`prev()` 与 `next()` 在首尾边界（`0` 与 `length - 1`）之间循环切换。切图请求先触发 `onChange(index)`，随后触发 `onChange(index, previousIndex)`；外部直接更新受控 `value` 属性不会补发 `onChange`。触摸长按触发 `onLongPress(index)`，`indicator` 渲染属性接收 `{ index, length }`。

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
| `--c-image-preview-action-background-color` | `transparent` | `background-color` |
| `--c-image-preview-action-background-color-disabled` | `transparent` | `background-color` |
| `--c-image-preview-color-action-disabled-text` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-image-preview-action-background-color-hover` | `var(--c-color-neutral-2)` | `background-color` |
| `--c-image-preview-color-action-hover-text` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-image-preview-color-action-text` | `var(--c-color-neutral-8)` | `color` |
| `--c-image-preview-close-button-background-color` | `rgba(0, 0, 0, 0.5)` | `background` |
| `--c-image-preview-close-button-text-color` | `var(--c-color-white)` | `color` |
| `--c-image-preview-loading-background-color` | `#232324` | `background-color` |
| `--c-image-preview-color-loading-text` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-image-preview-color-scale-value-text` | `var(--c-color-white)` | `color` |
| `--c-image-preview-toolbar-background-color` | `var(--c-sys-color-surface-default)` | `background-color` |
| `--c-image-preview-font-size-action` | `14px` | `font-size` |
| `--c-image-preview-font-size-loading` | `18px` | `font-size` |
| `--c-image-preview-margin-action-right` | `var(--c-spacing-none)` | `margin-inline-end` |
| `--c-image-preview-overlay-background-color` | `var(--c-color-overlay-bg)` | `background-color` |
| `--c-image-preview-padding-action-content` | `13px` | `padding` |
| `--c-image-preview-close-button-right` | `36px` | `inset-inline-end` |
| `--c-image-preview-close-button-top` | `36px` | `top` |
| `--c-image-preview-position-toolbar-bottom` | `46px` | `bottom` |
| `--c-image-preview-close-button-width` | `32px` | `height`, `line-height`, `width` |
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
| `--c-image-title-text-color-footer-outer` | `var(--c-sys-color-content-primary)` | `color` |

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
