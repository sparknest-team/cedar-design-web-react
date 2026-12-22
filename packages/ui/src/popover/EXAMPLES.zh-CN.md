点击触发元素后展示结构化内容。Popover 可以包含按钮、表单和其他交互元素；纯文字说明使用 Tooltip。

## 基础示例

### 基础用法

点击按钮查看设备状态。自定义弹层主题时，把变量设在弹层实际挂载的容器上。

<demo src="./__demos__/PopoverBasics.zh-CN.tsx"></demo>

## 交互与控制

### 交互内容与状态保留

Popover 默认 `unmountOnClose={false}`，关闭后保留表单草稿。

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。内容默认对齐阅读起点，弹层继承来源方向；逻辑 `start` / `end` 对齐随方向变化，显式 `left` / `right` 方位保持物理语义。

开启 `hideEmpty` 时，无标题且正文仅包含空白文本则隐藏面板，不修改 `open` 状态；标题或正文出现后自动显示。组件节点视为有内容。

<demo src="./__demos__/QuickNote.zh-CN.tsx"></demo>
