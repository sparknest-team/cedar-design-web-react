允许自由输入的单行文本框，候选用于快捷填写。

`shouldOpen` 控制是否允许展开，`filterOption` 控制逐项过滤；它们不是同一个设置。没有候选、禁用或只读时不会打开。自动补全不提供列表或选择器式的固定枚举展示。

## 基础示例

### 基础输入与选择

输入文本以匹配候选建议，也可直接保留自由输入内容。

<demo src="./__demos__/AutoCompleteDemo.zh-CN.tsx"></demo>

### 自定义文本提交

选择候选项立即提交；输入自定义文本后点击确认。

<demo src="./__demos__/CustomDraft.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/AppearanceComparison.zh-CN.tsx"></demo>

## 匹配与候选列表

### 展开条件与过滤

分别配置 `shouldOpen` 与 `filterOption`，控制面板何时允许展开以及如何筛选候选。

<demo src="./__demos__/MatchingPolicy.zh-CN.tsx"></demo>

### 大小写匹配

通过 `caseSensitive` 和 `searchFields` 控制内置候选匹配的大小写敏感度与检索字段。

<demo src="./__demos__/CaseSensitive.zh-CN.tsx"></demo>

### 分组间距

分组候选项标题与菜单项保持统一对齐与分组间距。

<demo src="./__demos__/GroupedSuggestionsFooter.zh-CN.tsx"></demo>

### 虚拟列表

传入 `virtualListProps` 在大量候选项下启用虚拟滚动。

<demo src="./__demos__/VirtualDevicePicker.zh-CN.tsx"></demo>

## 内容与字段定制

### 自定义字段与内容

通过 `fieldNames` 映射业务数据结构，并用 `renderOption` 与 `footer` 定制候选列表内容。

<demo src="./__demos__/CustomFields.zh-CN.tsx"></demo>

### 外观与颜色

结合前后缀装饰、状态语义色与输入变体定制字段展示。

<demo src="./__demos__/FieldDecoration.zh-CN.tsx"></demo>

## 交互与键盘

### 交互状态对比

在同一实例上切换禁用、只读和错误状态后再操作控件，比较可编辑性和交互反馈。

<demo src="./__demos__/FieldStates.zh-CN.tsx"></demo>

### 键盘与无障碍

使用上下方向键导航候选、Enter 选择提交、Escape 关闭弹层，并保持输入框光标编辑能力。

<demo src="./__demos__/KeyboardGuide.zh-CN.tsx"></demo>

## 异步与配置

### 异步建议

向 `options` 传入异步加载函数以按需请求远程建议，组件自动管理加载等待与过期请求取消。

<demo src="./__demos__/RemoteSuggestions.zh-CN.tsx"></demo>

### 透传配置边界与优先级

通过 `triggerProps` 调整候选弹层的弹出方向与偏移，内部展开与禁用状态仍由组件统一托管。

<demo src="./__demos__/SuggestionPlacement.zh-CN.tsx"></demo>
