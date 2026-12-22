给页面或局部区域添加文字、图片水印。组件会自动响应属性和主题变化，无需手动刷新。

## 基础示例

### 基础用法

使用 `content` 设置文字水印，子元素放置被水印覆盖的内容。修改文字或颜色会重新生成水印；水印不拦截指针操作，隐藏后重新显示只保留一层水印。

<demo src="./__demos__/RepeatingWatermark.zh-CN.tsx"></demo>

## 内容与展示

### 多行文本

通过字符串数组设置多行文字水印。

<demo src="./__demos__/WatermarkMultiline.zh-CN.tsx"></demo>

### 图片水印

图片优先于文字；图片加载失败触发 `onError`（`source="image"`）且存在 `content` 文字时会自动回退为文字水印，恢复图片后仍只保留一层水印。

<demo src="./__demos__/WatermarkFallback.zh-CN.tsx"></demo>

### 全屏水印

开启 `fullscreen` 后，水印层固定覆盖整个视口且不拦截指针操作；退出后回到原局部容器，子元素内容保持在原位置。重复切换不会累积水印层，卸载会移除该实例的水印。

<demo src="./__demos__/WatermarkFullscreen.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义

调整旋转、间距、偏移、字体、重复和错列方式。

<demo src="./__demos__/WatermarkGeometry.zh-CN.tsx"></demo>
