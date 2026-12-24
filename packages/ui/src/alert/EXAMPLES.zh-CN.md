五种变体分别是 `default`（实色）、`standard`（浅底加细描边）、`text`（文字）、`outline`（描边）和 `tonal`（浅底无描边）。

向用户显示警告的信息时，通过警告提示，展现需要关注的信息。

## 基础示例

### 基础用法

展现需要关注的信息，适用于简短的警告提示。

<demo src="./__demos__/AlertBasic.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

`standard`、`tonal` 和 `outline` 的标题和正文分别使用主、次文本色。实色变体使用浅色文字，`text` 变体使用状态色文字。状态图标和 `outline` 描边使用强调色。`standard` 与 `tonal` 沿用 Section 的浅底色。需要中性状态时，使用 `status="default"`。

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/AlertAppearanceDemo.zh-CN.tsx"></demo>

## 内容与展示

### 标题、对齐与通栏

比较标题层级（`title`）、内容居中（`center`）与通栏布局（`banner`）。通栏用于页面级提示；操作和关闭能力另见后续示例。

<demo src="./__demos__/AlertContent.zh-CN.tsx"></demo>

### 隐藏图标

通过 `icon` 属性替换内置图标，或通过 `showIcon={false}` 隐藏状态图标。

<demo src="./__demos__/AlertWithoutIcon.zh-CN.tsx"></demo>

### 操作项

通过 `action` 属性自定义右侧操作按钮。

<demo src="./__demos__/AlertAction.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义图标

通过 `icon` 属性传入自定义前置图标。

<demo src="./__demos__/AlertIcon.zh-CN.tsx"></demo>

## 交互与控制

### 关闭入口与自定义图标

设置 `closable` 开启关闭按钮，或通过 `closeIcon` 替换关闭图形。关闭入口支持点击、Space 与 Enter，`onClose` 表示开始关闭，`onClosed` 在退出动画结束后触发；可访问名称使用通用语言词条 `common.close`。

<demo src="./__demos__/AlertDismiss.zh-CN.tsx"></demo>
