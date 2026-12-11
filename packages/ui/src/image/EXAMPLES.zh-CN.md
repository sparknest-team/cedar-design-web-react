## 基础示例

### 基础用法

<demo src="__demos__/ImageThumbnailDemo.zh-CN.tsx"></demo>

## 图片展示与状态

### 填充模式

<demo src="__demos__/Fit.zh-CN.tsx"></demo>

### 图片说明与附加内容

<demo src="__demos__/Caption.zh-CN.tsx"></demo>

### 错误状态

<demo src="__demos__/ErrorState.zh-CN.tsx"></demo>

### 加载状态

<demo src="__demos__/Loading.zh-CN.tsx"></demo>

### 懒加载与回退

图片由浏览器调度懒加载。主 URL 失败后尝试一次备用图。

<demo src="__demos__/LazyAndFallback.zh-CN.tsx"></demo>

## 预览入口与分组

### 禁用预览

<demo src="__demos__/DisablePreview.zh-CN.tsx"></demo>

### 预览入口与受控

<demo src="__demos__/PreviewEntry.zh-CN.tsx"></demo>

### 单图 Preview

<demo src="__demos__/ImagePreviewDemo.zh-CN.tsx"></demo>

### 命令式预览

<demo src="__demos__/Imperative.zh-CN.tsx"></demo>

### 图片预览组

分组按子图片顺序编号。点击第二张缩略图可从第 2 张打开。

<demo src="__demos__/RegisteredGroup.zh-CN.tsx"></demo>

### 数据驱动预览组

通过 images 传入 URL 列表。图片序号从 1 开始。

<demo src="__demos__/ImageGalleryDemo.zh-CN.tsx"></demo>

## 预览定制与交互

### 水波与行内

<demo src="__demos__/RippleInline.zh-CN.tsx"></demo>

### 点击背景层关闭

<demo src="__demos__/OverlayClose.zh-CN.tsx"></demo>

### 错误时仍显示 Footer

<demo src="__demos__/KeepFooter.zh-CN.tsx"></demo>

### 自定义预览内容

<demo src="__demos__/CustomPreview.zh-CN.tsx"></demo>

### 全屏与下载

<demo src="__demos__/ImageDisplayActions.zh-CN.tsx"></demo>

### 尺寸、圆角与位置

<demo src="__demos__/Presentation.zh-CN.tsx"></demo>

### 指定挂载容器

预览被挂载到示例中的独立容器。

<demo src="__demos__/PopupContainer.zh-CN.tsx"></demo>

## 生命周期

### PreviewGroup track lifecycle / 轨道生命周期

<demo src="__demos__/ImageGroupLifecycle.zh-CN.tsx"></demo>

### 预览交互生命周期

<demo src="__demos__/ImageInteractionLifecycle.zh-CN.tsx"></demo>

## 保留的实例句柄

### 卸载后调用旧预览句柄

保存句柄并卸载预览，通过旧句柄尝试打开时，请求次数保持为零。重新挂载后可以正常打开。

<demo src="./__demos__/ImagePreviewRetainedHandle.zh-CN.tsx"></demo>
