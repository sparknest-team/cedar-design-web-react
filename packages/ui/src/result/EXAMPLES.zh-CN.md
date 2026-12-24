用于反馈一系列操作任务的处理结果，当有重要操作需告知用户处理结果，且反馈内容较为复杂时使用。

## 基础示例

### 基础用法

点击「下一个状态」循环切换六种本地结果状态并更新标题与图形，点击「重置状态」恢复为 `info`；按钮不发起请求或页面导航。`Result` 只展示传入的 `status`，不根据标题文字推断成功或失败。

<demo src="./__demos__/ResultBasic.zh-CN.tsx"></demo>

## 内容与展示

### 成功、警告与失败

对比语义状态（`success`、`warning`、`danger`）如何影响图形、标题和操作区；HTTP 状态与自定义图形另行展示。

<demo src="./__demos__/ResultOutcomes.zh-CN.tsx"></demo>

### HTTP 结果状态对比

比较无权限（`403`）、资源不存在（`404`）和服务器错误（`500`）的内容层级，按业务恢复路径选择操作文案。

<demo src="./__demos__/ResultHttp.zh-CN.tsx"></demo>

### 完整功能

组合自定义 `icon`、`subtitle`、`extra` 操作按钮和补充排查说明区域。

<demo src="./__demos__/ResultDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义状态

通过 `icon` 属性传入自定义状态图标，并通过 `extra` 配置多个操作按钮。

<demo src="./__demos__/ResultCustom.zh-CN.tsx"></demo>
