用于展示标题、段落、文本内容。

## 基础示例

### 基础用法

排版组件用于展示标题、段落、文本内容，这里展示了排版的组合使用。

<demo src="./__demos__/TypographyDemo.zh-CN.tsx"></demo>

## 内容与展示

### 标题

展示不同级别的标题。

<demo src="./__demos__/TypographyTitles.zh-CN.tsx"></demo>

### 文本

不同语义状态与修饰样式的文本。

<demo src="./__demos__/TypographyTextStyles.zh-CN.tsx"></demo>

### 段落

文本段落样式。长文本推荐默认行高，短文本推荐 `spacing="close"`。

<demo src="./__demos__/TypographyParagraphs.zh-CN.tsx"></demo>

### 省略

在空间不足时省略多行文本内容，支持 JS 测量省略、CSS 省略、Tooltip / Popover 以及展开折叠。

<demo src="./__demos__/TypographyEllipsis.zh-CN.tsx"></demo>

## 交互与控制

### 可交互

提供复制、编辑文本等交互能力。

<demo src="./__demos__/TypographyOperations.zh-CN.tsx"></demo>

## 生命周期与边界

### 测量与复制反馈生命周期

重复复制只保留最新反馈计时，隐藏或卸载会立即取消未结束的反馈与省略测量任务。

<demo src="./__demos__/TypographyLifecycle.zh-CN.tsx"></demo>
