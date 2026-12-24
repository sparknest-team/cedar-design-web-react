点击元素，弹出气泡式的确认框。

## 基础示例

### 基础用法

点击按钮打开确认框；确认或取消后收起。`children` 应提供可聚焦的触发元素（复杂结构可使用 `renderReference`）。打开后焦点进入非模态确认框，`Escape` 请求关闭；关闭时若焦点仍在确认框内则返回触发元素。

<demo src="./__demos__/PopconfirmDemo.zh-CN.tsx"></demo>

## 外观与状态

### 确认框状态

通过 `status` 属性设置确认框语义状态（`info`、`success`、`warning`、`danger`）。

<demo src="./__demos__/PopconfirmStatus.zh-CN.tsx"></demo>

## 布局与排列

### 弹出位置

支持 12 个弹出方位，继承最近的 `dir="ltr|rtl"` 阅读方向，内容与操作按钮按逻辑方向排列。

<demo src="./__demos__/PopconfirmPlacement.zh-CN.tsx"></demo>

## 内容与展示

### 关闭守卫

`beforeConfirm(payload, done, context)` 与 `beforeCancel(payload, done, context)` 支持返回布尔值、`Promise` 或调用 `done` 回调；等待期间自动展示加载状态并标记 `aria-busy`。

<demo src="./__demos__/PopconfirmGuard.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义按钮

通过 `confirmButtonText` 与 `cancelText`（或 `icon`）自定义操作按钮文案与图标。

<demo src="./__demos__/PopconfirmCustom.zh-CN.tsx"></demo>
