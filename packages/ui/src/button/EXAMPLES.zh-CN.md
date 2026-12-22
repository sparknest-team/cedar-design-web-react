用于触发操作或页面跳转。五种变体分别是 `default`（实色）、`standard`（浅底加细描边）、`text`（文字）、`outline`（描边）和 `tonal`（浅底无描边）；当 `status` 和 `variant` 均为 `default` 时，按钮为黑底白字。`Button` 和 `ButtonGroup` 默认不带阴影，需要时可显式设置 `elevation`。

禁用配色按变体区分：彩色实心使用淡化状态背景，`text` 与 `outline` 保持透明背景并淡化状态文字，`tonal` 保留浅色背景，中性按钮使用中性禁用色。禁用时暂停 `color` 与 `textColor` 覆盖，并关闭悬停、按压反馈与阴影。

## 基础示例

### 八种主题色

<demo src="./__demos__/basic.zh-CN.tsx"></demo>

## 外观与状态

### 变体、状态与尺寸

<demo src="./__demos__/variants.zh-CN.tsx"></demo>

### 五档尺寸

<demo src="./__demos__/sizes.zh-CN.tsx"></demo>

### 禁用与链接拦截

<demo src="./__demos__/disabled.zh-CN.tsx"></demo>

### 自定义颜色

<demo src="./__demos__/custom-color.zh-CN.tsx"></demo>

## 图标与布局

### 图标与图文布局

<demo src="./__demos__/icons.zh-CN.tsx"></demo>

### 块级按钮

<demo src="./__demos__/block.zh-CN.tsx"></demo>

## 按钮组

### 按钮组继承与覆盖

<demo src="./__demos__/group-inheritance.zh-CN.tsx"></demo>

### 按钮组布局

<demo src="./__demos__/group-layout.zh-CN.tsx"></demo>

### 按钮组图文与加载

<demo src="./__demos__/group-content.zh-CN.tsx"></demo>

## 表单与事件

### 表单控件尺寸对照

切换尺寸和外观，比较同一行的控件高度、清空按钮和不换行的已选标签。

<demo src="../field-decorator/__demos__/ControlSizes.zh-CN.tsx"></demo>

### 原生表单、焦点与触摸事件

提交或重置表单，试试 Tab 跳过按钮、聚焦、失焦和触摸。

<demo src="./__demos__/form.zh-CN.tsx"></demo>

## 加载与操作反馈

### 加载动画、布局与尺寸

<demo src="./__demos__/loading-gallery.zh-CN.tsx"></demo>

### 加载指示器样式

<demo src="./__demos__/loading-appearance.zh-CN.tsx"></demo>

### 水波与阴影反馈

<demo src="./__demos__/feedback.zh-CN.tsx"></demo>

### 受控加载与失败恢复

<demo src="./__demos__/controlled-loading.zh-CN.tsx"></demo>
