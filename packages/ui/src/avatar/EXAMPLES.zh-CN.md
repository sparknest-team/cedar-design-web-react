用于展示用户或事物的头像，支持图片、文字、图标和头像组。

## 基础示例

### 基础用法

头像默认使用圆形与标准尺寸；没有图片时可通过 `children` 展示文字缩写或图标，也可传入 `imageUrl` 显示图片。

<demo src="./__demos__/AvatarBasics.zh-CN.tsx"></demo>

## 外观与状态

### 尺寸与形状对比

比较相同内容在各尺寸下的占位，以及圆形与方形边界效果。

<demo src="./__demos__/AvatarShapeSizes.zh-CN.tsx"></demo>

### 颜色与边框

使用 `color` 设置背景色，并通过 `bordered` 与 `borderColor` 控制描边样式。

<demo src="./__demos__/AvatarColors.zh-CN.tsx"></demo>

### 头像可悬停

设置 `hoverable` 后，鼠标悬停时头像会放大，可单独使用或用于头像组中。

<demo src="./__demos__/AvatarHoverFeedback.zh-CN.tsx"></demo>

## 布局与排列

### 头像组排列与溢出

比较横向和纵向头像组，观察 `maxCount` 最大显示数量、重叠顺序和溢出汇总浮层。

<demo src="./__demos__/AvatarGroupLayout.zh-CN.tsx"></demo>

## 内容与展示

### 文字自适应

默认按头像宽度自动缩放过长文字；将 `autoFixFontSize` 设为 `false` 可保持原始字号。

<demo src="./__demos__/AvatarAutoFit.zh-CN.tsx"></demo>

### 图片头像

使用 `imageUrl` 设置图片并通过 `alt` 提供替代文本，也可在 `children` 中放置自定义图片节点。

<demo src="./__demos__/AvatarImageSources.zh-CN.tsx"></demo>

### 图片填充

使用 `objectFit` 控制图片在头像区域内的填充方式。

<demo src="./__demos__/AvatarObjectFit.zh-CN.tsx"></demo>

### 加载与回退

通过 `lazy` 与 `loading` 控制延迟加载和占位图；加载失败时可用 `error` 图片或 `errorContent` 自定义回退节点。

<demo src="./__demos__/ProfileImageFallbackDemo.zh-CN.tsx"></demo>

## 交互与控制

### 交互图标

使用 `triggerIcon` 添加交互入口，`triggerType` 支持独立按钮（`button`）和悬浮遮罩（`overlay`）两种形式。

<demo src="./__demos__/AvatarDemo.zh-CN.tsx"></demo>
