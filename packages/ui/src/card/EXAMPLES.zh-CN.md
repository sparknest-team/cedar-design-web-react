用于组织图文摘要、状态分组与局部操作入口的表面容器，支持多种视觉变体、封面排列方向以及原位顶层浮动展开。

属性或数据源同步变更时会立即淘汰旧的渲染批次；关闭、切换为横向布局或组件卸载会取消未完成的帧调度与定时器，保持浮起生命周期阶段一致。

## 基础示例

### 基础用法与副标题

组合标题、副标题与正文内容构成单张卡片。

<demo src="./__demos__/CardBasics.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后并排展示全部可选值，其余配置与内容保持一致，便于观察 `default`、`outline` 与 `tonal` 等组合效果。

<demo src="./__demos__/CardAppearanceLab.zh-CN.tsx"></demo>

### 卡片尺寸与标题层级

通过 `size` 控制布局间距密度，通过 `headingLevel` 指定 `h1` 至 `h6` 的语义标题层级与字号阶梯；省略正文或描述时对应容器与间距一并收起。

<demo src="./__demos__/CardSizeAndHeadings.zh-CN.tsx"></demo>

### 悬浮样式

开启 `hoverable` 后，将指针移到卡片上查看悬停阴影反馈。

<demo src="./__demos__/CardHoverable.zh-CN.tsx"></demo>

## 布局与排列

### 图片与三种布局

切换 `direction`（`column`、`row`、`row-reverse`）调整封面与正文的排列顺序，并对比 `imageSrc` 与自定义 `cover` 内容。

<demo src="./__demos__/CardCoverLayout.zh-CN.tsx"></demo>

### 组合 Tabs 与嵌套卡片

外层卡片承载报告视图，内部配合页签切换不同维度的嵌套子卡片与分组章节，保持清晰的标题层级。

<demo src="./__demos__/CardNestedTabs.zh-CN.tsx"></demo>

## 内容与展示

### 长标题与提示

长标题可通过自定义渲染节点结合样式省略与提示组件展示完整文本。

<demo src="./__demos__/CardLongTitle.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义标题区域

通过 `header` 属性提供完整的自定义头部结构。

<demo src="./__demos__/CardCustomHeader.zh-CN.tsx"></demo>

### 内容插槽

按需组合标题右侧操作区、描述、上下分割线与底部操作栏。

<demo src="./__demos__/CardContentSlots.zh-CN.tsx"></demo>

## 交互与控制

### 水波与点击事件

开启 `ripple` 并绑定 `onClick`，查看指针与键盘激活时的交互反馈。

<demo src="./__demos__/CardRippleClick.zh-CN.tsx"></demo>

### 浮动展开与关闭

通过 `floating` 与 `onFloatingChange` 控制纵向卡片的顶层浮动展开，编辑内容后可通过内置关闭按钮或 `Escape` 收起。

<demo src="./__demos__/CardDemo.zh-CN.tsx"></demo>

## 生命周期与边界

### Floating scheduler lifecycle / 浮起调度生命周期

切换水波、过渡时长、可见性与挂载状态，验证浮层草稿保留与背景状态恢复。

<demo src="./__demos__/CardFloatingLifecycle.zh-CN.tsx"></demo>
