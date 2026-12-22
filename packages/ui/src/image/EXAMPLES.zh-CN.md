展示图片资源，内置加载占位、失败回退、底部说明以及单图或分组大图预览能力。

## 基础示例

### 基础用法

设置 `src` 即可获得带预览能力的图片组件。

<demo src="./__demos__/ImageThumbnailDemo.zh-CN.tsx"></demo>

## 图片展示与状态

### 填充模式

通过 `objectFit` 控制图片如何适应容器。

<demo src="./__demos__/Fit.zh-CN.tsx"></demo>

### 图片说明与附加内容

比较图片说明和附加内容的位置；通过 `title`、`description` 和 `footerPosition` 控制说明文案的展示位置，通过 `extra` 在页脚定制额外内容。

<demo src="./__demos__/Caption.zh-CN.tsx"></demo>

### 错误状态

图片加载失败时展示默认错误态，也可用 `error` 自定义。示例使用损坏的内联图片数据触发解码失败，不发送无效网络请求。

<demo src="./__demos__/ErrorState.zh-CN.tsx"></demo>

### 加载状态

通过 `showLoader` 显示默认加载效果，或通过 `loader` 自定义、模拟渐进加载。

<demo src="./__demos__/Loading.zh-CN.tsx"></demo>

### 懒加载与回退

`lazy` 使用原生 `loading="lazy"`；失败时可用 `fallbackSrc` 回退。

<demo src="./__demos__/LazyAndFallback.zh-CN.tsx"></demo>

## 预览入口与分组

### 禁用预览

<demo src="./__demos__/DisablePreview.zh-CN.tsx"></demo>

### 预览入口与受控

通过 `previewSrc`、`open` / `onOpenChange` 和 `previewProps` 配置 Image 内嵌预览。

<demo src="./__demos__/PreviewEntry.zh-CN.tsx"></demo>

### 单图 Preview

`ImagePreview` 只接收单个 `src`，负责缩放、旋转、拖拽和全屏等变换。

<demo src="./__demos__/ImagePreviewDemo.zh-CN.tsx"></demo>

### 命令式预览

命令式 API 对单图和多图返回同一套控制方法。

<demo src="./__demos__/Imperative.zh-CN.tsx"></demo>

### 图片预览组

`ImagePreviewGroup` 可以收集子 Image，集合状态只由 Group 管理。继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖；预览集合的上一张/下一张、水平键与滑动沿阅读方向工作，值数组不反转，图片序号保持 LTR 数值显示。

<demo src="./__demos__/RegisteredGroup.zh-CN.tsx"></demo>

### 数据驱动预览组

也可以直接传入 `images`，用按钮打开预览。

<demo src="./__demos__/ImageGalleryDemo.zh-CN.tsx"></demo>

## 预览定制与交互

### 水波与行内

`ripple` 开启点击水波；`block` 设为 `false` 时作为行内元素排列。

<demo src="./__demos__/RippleInline.zh-CN.tsx"></demo>

### 点击背景层关闭

通过 `previewProps.overlayClosable` 控制点击图片外的背景层是否关闭预览。左图开启，右图关闭；点击图片本身均不会关闭预览。

<demo src="./__demos__/OverlayClose.zh-CN.tsx"></demo>

### 错误时仍显示 Footer

`hideFooter="never"` 可在加载失败时仍展示底部信息。

<demo src="./__demos__/KeepFooter.zh-CN.tsx"></demo>

### 自定义预览内容

关闭图标、指示器与操作区均可自定义。

<demo src="./__demos__/CustomPreview.zh-CN.tsx"></demo>

### 尺寸、圆角与位置

`width` / `height`、`radius` 和 `objectPosition` 控制几何与裁切位置。

<demo src="./__demos__/Presentation.zh-CN.tsx"></demo>

### 指定挂载容器

<demo src="./__demos__/PopupContainer.zh-CN.tsx"></demo>

## 生命周期

### PreviewGroup track lifecycle / 轨道生命周期

单图与预览组未设置 `popupContainer` 时均挂载到 `document.body` 并覆盖视口；只有显式 `false` 才原地渲染，需要父容器提供定位和尺寸。预览组仅由当前图片的加载或错误事件结束加载提示，切回已加载的缓存图片不会残留加载图标。

<demo src="./__demos__/ImageGroupLifecycle.zh-CN.tsx"></demo>

### 预览交互生命周期

<demo src="./__demos__/ImageInteractionLifecycle.zh-CN.tsx"></demo>
