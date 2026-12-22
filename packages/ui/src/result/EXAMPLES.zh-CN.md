用于反馈一系列操作任务的处理结果，当有重要操作需告知用户处理结果，且反馈内容较为复杂时使用。

## 基础示例

### 基础用法

切换六种结果状态，或重置为 info。

<demo src="./__demos__/ResultBasic.zh-CN.tsx"></demo>

## 内容与展示

### 成功、警告与失败

使用不同状态解释操作结果。

<demo src="./__demos__/ResultOutcomes.zh-CN.tsx"></demo>

### HTTP 结果状态对比

比较 403、404 和 500 三种错误页。

<demo src="./__demos__/ResultHttp.zh-CN.tsx"></demo>

### 完整功能

在网络错误提示下展示操作按钮和排查步骤。

<demo src="./__demos__/ResultDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义状态

自定义图标并展示两个操作按钮。

<demo src="./__demos__/ResultCustom.zh-CN.tsx"></demo>
