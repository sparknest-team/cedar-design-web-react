## Image API

从 `@cedar-design/ui-react/image` 导入 `Image`、`ImagePreview`、`ImagePreviewGroup`、`previewImage` 及相关类型。样式入口为 `@cedar-design/ui-react/image/style`。

### Image 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `src` | `string` | - | 缩略图图片地址。 |
| `previewSrc` | `string` | - | 打开大图预览时加载的高清预览图地址；省略时回退使用 `src`。 |
| `fallbackSrc` | `string` | - | 主缩略图加载失败时切换加载的回退图片地址。 |
| `alt` | `string` | - | 图片无障碍替代描述文本。 |
| `width` | `string \| number` | - | 缩略图容器宽度。 |
| `height` | `string \| number` | - | 缩略图容器高度。 |
| `objectFit` | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'fill'` | 图像裁切与填充模式。 |
| `objectPosition` | `string` | `'50% 50%'` | CSS `object-position`，控制图像内容在图片盒内的对齐位置。 |
| `radius` | `string \| number` | `0` | 图片圆角大小。 |
| `lazy` | `boolean` | `false` | 是否启用视口外图片的懒加载。 |
| `imgProps` | `ImgHTMLAttributes<HTMLImageElement>` | - | 透传给底层缩略图原生 `img` 元素的属性。 |
| `description` | `string` | - | 图片底部说明文字。 |
| `loadDescription` | `string` | - | 图片加载期间展示的提示说明文案。 |
| `hideFooter` | `boolean \| 'never'` | `false` | 是否隐藏底部说明与附加区域；设为 `'never'` 时始终保留底栏。 |
| `footerPosition` | `'inner' \| 'outer'` | `'inner'` | 底部说明区域位于图片盒内部（`'inner'`）或外部下方（`'outer'`）。 |
| `footerClass` | `PopupClassValue` | - | 底部说明栏附加类名。 |
| `showLoader` | `boolean` | `false` | 加载期间是否显示内置加载动画。 |
| `ripple` | `boolean` | `false` | 可预览缩略图点击时是否开启水波纹反馈。 |
| `block` | `boolean` | `true` | 容器是否按块级布局展示。 |
| `previewDisabled` | `boolean` | `false` | 是否禁用点击打开大图预览。 |
| `open` | `boolean` | - | 单图独立预览时的受控可见状态。 |
| `defaultOpen` | `boolean` | `false` | 单图独立预览时的非受控初始可见状态。 |
| `popupContainer` | `PopupContainer` | - | 大图预览浮层的挂载目标容器。 |
| `previewedImgProps` | `ImgHTMLAttributes<HTMLImageElement>` | - | 透传给预览大图原生 `img` 元素的属性。 |
| `previewProps` | `Partial<ImagePreviewProps>` | - | 透传给内置 `ImagePreview` 的额外查看器配置。 |

### Image 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `placeholder` | `ReactNode` | 图片加载完成前展示的自定义占位节点。 |
| `loader` | `ReactNode` | 自定义加载中指示节点。 |
| `error` | `ReactNode` | 图片加载失败时的自定义错误态内容。 |
| `errorIcon` | `ReactNode` | 默认错误态中的自定义图标节点。 |
| `extra` | `ReactNode` | 缩略图底部栏右侧附加操作内容。 |
| `previewActions` | `ReactNode` | 单图预览工具栏末尾追加的自定义操作节点。 |

### Image 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 单图独立预览弹层请求打开或关闭时触发。 |
| `onLoad` | `(event: SyntheticEvent<HTMLImageElement>) => void` | 缩略图加载成功时触发。 |
| `onError` | `(event: SyntheticEvent<HTMLImageElement>) => void` | 缩略图加载失败时触发。 |

### Image 实例方法

通过 `ref`（类型 `ImageInstance`）调用实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `showPreview` | `() => void` | 以编程方式触发当前缩略图的预览打开请求。 |

### ImagePreview 属性

可从 `image` 子入口导入 `ImagePreview`，或通过 `Image.Preview` 使用单图预览组件。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `src` | `string` | - | 预览展示的图片地址。 |
| `open` | `boolean` | - | 受控可见状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始可见状态。 |
| `popupContainer` | `PopupContainer` | - | 预览浮层的挂载目标容器，支持选择器、元素或 `false`（原地挂载）。 |
| `interaction` | `'auto' \| 'touch' \| 'desktop'` | `'auto'` | 预览手势与工具栏交互模式。 |
| `showToolbar` | `boolean` | `true` | 是否显示底部操作工具栏。 |
| `actionsLayout` | `ImagePreviewActionName[]` | - | 自定义工具栏内置按钮的展示项与排列顺序。 |
| `defaultScale` | `number` | `1` | 打开预览时的初始缩放倍率（正数）。 |
| `minScale` | `number` | `0.5` | 最小允许缩放倍率（正数）。 |
| `maxScale` | `number` | `8` | 最大允许缩放倍率（正数）。 |
| `scaleStep` | `number` | `0.5` | 每次放大或缩小的步进倍率（正数）。 |
| `wheelZoom` | `boolean` | - | 是否允许通过鼠标滚轮缩放图片。 |
| `keyboard` | `boolean` | - | 是否启用键盘快捷键控制。 |
| `draggable` | `boolean` | `true` | 是否允许指针拖动平移图片。 |
| `keepDragOffset` | `boolean` | `false` | 缩放还原或切图时是否保留当前拖拽偏移。 |
| `imagePreventDefault` | `boolean` | `false` | 是否阻止预览图片上的浏览器默认事件行为。 |
| `lockScroll` | `boolean` | `true` | 预览打开期间是否锁定页面背景滚动。 |
| `closable` | `boolean` | `true` | 是否显示右上角关闭按钮。 |
| `escToClose` | `boolean` | `true` | 按下 `Escape` 键是否关闭预览。 |
| `overlayClosable` | `boolean` | `true` | 点击遮罩背景空白区是否关闭预览。 |
| `previewedImgProps` | `ImgHTMLAttributes<HTMLImageElement>` | - | 附加到预览舞台原生 `img` 元素的属性。 |

### ImagePreview 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `image` | `(props: ImagePreviewImageSlotProps) => ReactNode` | 自定义预览舞台中的图像节点，接收变换状态与 `src`、`previewedImgProps`。 |
| `actions` | `ReactNode` | 追加到预览工具栏内的自定义操作按钮。 |
| `closeIcon` | `ReactNode` | 自定义关闭按钮图标。 |
| `overlay` | `ReactNode` | 自定义背景遮罩节点。 |
| `extra` | `ReactNode` | 预览层内的自定义附加浮层内容。 |

### ImagePreview 事件回调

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

### ImagePreview 实例方法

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

### ImagePreviewGroup 属性

可通过 `ImagePreviewGroup` 或 `Image.PreviewGroup` 使用多图预览组。除下表分组属性外，还继承 `ImagePreview` 的缩放、工具栏、手势与弹层挂载属性。图片序号均从 `1` 开始计数；当 `images` 图源更新导致受控 `value` 越界时，预览组会展示最接近的可用图片并请求更新到该序号。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `images` | `readonly string[]` | - | 显式传入预览图片地址列表；省略时按 DOM 顺序自动收集组内注册的 `Image` 缩略图。 |
| `value` | `number` | - | 受控当前预览图序号（从 `1` 开始）。 |
| `defaultValue` | `number` | `1` | 非受控初始预览图序号（从 `1` 开始）。 |
| `loop` | `boolean` | `false` | 首尾图片之间是否允许循环翻页。 |
| `open` | `boolean` | - | 受控预览弹层打开状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始打开状态。 |

### ImagePreviewGroup 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 包裹在预览组内的 `Image` 缩略图及其他布局节点。 |
| `indicator` | `(info: { imageNumber: number; length: number }) => ReactNode` | 自定义页码指示器，接收当前图号（从 `1` 开始）与总张数。 |
| `actions` | `(info: { url: string \| undefined }) => ReactNode` | 自定义工具栏附加操作，接收当前图片 `url`。 |
| `extra` | `(info: { url: string \| undefined }) => ReactNode` | 自定义预览附加内容，接收当前图片 `url`。 |
| `closeIcon` | `ReactNode` | 自定义右上角关闭按钮图标。 |

### ImagePreviewGroup 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: number) => void` | 请求切换预览图片时先触发，接收目标图号（从 `1` 开始）。 |
| `onChange` | `(value: number, previous: number) => void` | 紧随 `onValueChange` 触发，接收目标图号与上一图号；在受控 `value` 尚未更新的连续切图请求中，`previous` 会跟随上一次请求的目标序号。 |
| `onOpenChange` | `(open: boolean) => void` | 预览组弹层请求打开或关闭时触发。 |
| `onLongPress` | `(imageNumber: number) => void` | 触摸长按预览图时触发，接收当前图号。 |

### ImagePreviewGroup 实例方法

通过 `ref`（类型 `ImagePreviewGroupInstance`）调用以下多图预览控制方法（同时包含 `ImagePreviewInstance` 的全部缩放、旋转与全屏方法）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `(imageNumber?: number) => void` | 打开预览组，可选直接定位到指定图号（从 `1` 开始）。 |
| `close` | `() => void` | 关闭预览组弹层。 |
| `prev` | `() => void` | 切换到上一张图片。 |
| `next` | `() => void` | 切换到下一张图片。 |
| `to` | `(imageNumber: number) => void` | 切换到指定图号（从 `1` 开始）。 |

### 函数式调用

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `Image.preview` | `(options: UserImagePreviewOptions) => ImagePreviewHandle` | 在浏览器中命令式打开单图或多图预览（支持传图片 URL、URL 数组或完整 `ImagePreviewOptions`，多图支持相同的切图回调），返回与 `ImagePreviewGroupInstance` 一致的操作句柄。 |
| `previewImage` | `(options: UserImagePreviewOptions) => ImagePreviewHandle` | 与 `Image.preview` 等价的独立函数导出。 |
