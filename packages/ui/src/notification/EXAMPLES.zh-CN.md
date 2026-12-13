## 基础示例

### 基础用法

显示标题、正文和页脚确认按钮。

<demo src="./__demos__/NotificationBasics.zh-CN.tsx"></demo>

## 外观与状态

### 外观和同 ID 更新

对照状态与外观，再验证进度更新。

<demo src="./__demos__/NotificationDemo.zh-CN.tsx"></demo>

## 布局与排列

### 位置队列

分别管理两个角落的队列，观察关闭回调。

<demo src="./__demos__/NotificationQueues.zh-CN.tsx"></demo>

### 通知层级

通过 Provider 为队列设置通知层级。

<demo src="./__demos__/NotificationLayer.zh-CN.tsx"></demo>

## 交互与控制

### 更新计时和异步关闭回调

仅更新正文会保留原计时，传入时长会重新开始。

<demo src="./__demos__/NotificationTiming.zh-CN.tsx"></demo>
