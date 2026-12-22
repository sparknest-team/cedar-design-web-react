提供统一排版、语义颜色与交互状态的文字导航链接。

## 基础示例

### 基础用法

链接的基本用法。

<demo src="./__demos__/LinkDemo.zh-CN.tsx"></demo>

## 外观与状态

### 链接尺寸与语义颜色

比较五档尺寸和八种语义颜色，文字、图标与加载图标同步缩放。

<demo src="./__demos__/LinkAppearance.zh-CN.tsx"></demo>

### 链接模式

设置 `href` 后渲染为可导航链接；使用 `target="_blank"` 时建议同时设置 `rel="noopener noreferrer"`。

<demo src="./__demos__/LinkNativeAttributes.zh-CN.tsx"></demo>

### 下划线

通过 `underline` 设置下划线的显示策略。

<demo src="./__demos__/LinkUnderlineModes.zh-CN.tsx"></demo>

### 禁用状态

禁用状态下不会触发导航或点击事件。

<demo src="./__demos__/LinkDisabledNavigation.zh-CN.tsx"></demo>

### 悬浮态底色

开启 `hoverable` 后增加内边距与悬浮/按下底色，不影响下划线策略；键盘聚焦使用 `:focus-visible` 显示焦点轮廓。

<demo src="./__demos__/LinkHoverBackground.zh-CN.tsx"></demo>

## 内容与展示

### 图标

通过 `icon` 设置带图标的链接，设为 `true` 时显示默认链接图标，也可传入自定义图标节点。

<demo src="./__demos__/LinkDecorativeIcons.zh-CN.tsx"></demo>

## 交互与控制

### 加载中状态

设置 `loading` 让链接处于加载中状态并阻止点击与跳转；首次激活准备报告，完成后再次激活交给浏览器原生下载。

<demo src="./__demos__/LinkReportDownload.zh-CN.tsx"></demo>
