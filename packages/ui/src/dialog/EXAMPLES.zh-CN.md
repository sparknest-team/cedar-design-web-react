`draggable` 开启时，标题中的 input、textarea、button、带 `href` 的链接和可编辑内容保留原生指针行为，不启动拖动；普通标题区域仍可拖动。非居中模式支持数字 `top={0}`，与字符串 `"0px"` 一样表示距顶部零像素。

在当前页面打开一个浮层，承载相关操作。组件式与函数式 API 命名一致。

## 基础示例

### 基本用法

<demo src="__demos__/DialogDemo.zh-CN.tsx"></demo>

## 调用方式与内容

### 函数调用

<demo src="__demos__/Service.zh-CN.tsx"></demo>

### Alert

<demo src="__demos__/Alert.zh-CN.tsx"></demo>

### 确认框

<demo src="__demos__/Confirm.zh-CN.tsx"></demo>

### 消息提示

设置 `status` 为 `info` / `success` / `warning` / `danger` 显示对应图标；函数式调用使用 `Dialog.info()` / `.success()` / `.warning()` / `.error()`（`.error()` 对应 `status: "danger"`）。

<demo src="__demos__/Messages.zh-CN.tsx"></demo>

### 弹出层表单

<demo src="__demos__/Form.zh-CN.tsx"></demo>

### 简洁模式

`simple` 适合内容简短、操作聚焦的对话框。

<demo src="__demos__/Simple.zh-CN.tsx"></demo>

### 函数调用的挂载目标

函数调用保留显式配置或 `setDefaultOptions` 中的 `popupContainer`，复用组件的选择器 / `HTMLElement` 解析；缺失或非法选择器按组件规则回退 `body`。默认挂载 `body`，`false` 则在服务自己创建的 `body` 宿主内原地渲染。`handle.update({ popupContainer })` 迁移同一个对话框，保留内容状态；关闭后清理目标中的内容及服务宿主，不等待普通通知回调。自定义容器控制 DOM 挂载位置，视觉布局仍遵守 Dialog 定位和容纳块规则。

<demo src="__demos__/DialogServiceContainer.zh-CN.tsx"></demo>

## 尺寸与布局

### 弹窗尺寸与长内容

分别打开弹窗，比较宽度、全屏或长内容的可视范围；关闭当前弹窗后再打开另一种布局。

<details>
<summary>配置说明与使用限制</summary>

#### 对话框宽度

通过 `width` 自定义宽度。

</details>

<demo src="__demos__/SizeComparison.zh-CN.tsx"></demo>

### 去除内容边距

通过 `bodyClass` / `bodyStyle` 自定义内容区样式。

<demo src="__demos__/Padding.zh-CN.tsx"></demo>

### 最大高度

<demo src="__demos__/Height.zh-CN.tsx"></demo>

## 交互与定制

### 可拖动

标题拖动只由发起手势的主指针控制。停用 `draggable`、关闭、进入全屏、丢失指针捕获或所属窗口失焦以及卸载都会结束当前手势并释放监听和捕获。重新启用后需发起新手势，不会接续旧指针；停用保留当前偏移，全屏和关闭结束后的重置恢复默认位置。监听归属标题元素所在文档。

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。内容、标题与动作间距使用逻辑起止位置；外部弹层继承来源方向。关闭、确认、取消和未提交状态不因方向切换改变。

<demo src="__demos__/Draggable.zh-CN.tsx"></demo>

### 自定义底部

`footer` 传入渲染函数时会接收 `{ confirm, cancel, close }` 方法，便于组合自定义操作。

<demo src="__demos__/Footer.zh-CN.tsx"></demo>

### 上下分割线

打开面板后，分别切换两个开关，对比上、下分割线。初始均关闭。

<demo src="__demos__/Dividers.zh-CN.tsx"></demo>

### 定制按钮文字

<demo src="__demos__/Labels.zh-CN.tsx"></demo>

### 高级属性

组合 `footer`、`hideTitle`、`bodyClass` / `bodyStyle` 和 `unmountOnClose` 控制对话框的渲染行为。

<demo src="__demos__/Advanced.zh-CN.tsx"></demo>

## 异步与关闭控制

### 异步关闭

<demo src="__demos__/AsyncClose.zh-CN.tsx"></demo>

### 关闭守卫

`beforeClose({ action }, done, context)` 用于拦截关闭操作。只记录日志的同步钩子应显式 `return true`；同步返回 `undefined` 表示仍在等待 `done` 回调，返回 `Promise<void>` 正常完成后会放行。

`beforeClose` 等待期间显示加载反馈并标记 `aria-busy`；拒绝或失败后恢复，重复提交不再启动同一操作。普通事件回调返回的 Promise 不参与加载。函数调用的通知回调不控制任务完成：服务的选择或关闭结果独立于回调异常结算，关闭完成时仍会清理所属宿主。

Promise 与 `done` 共用一次完成状态：`false` / `done(false)` 阻止，`true` / `done()` 允许；`Promise<void>` 正常完成允许。重复完成只生效一次，异常触发 `onGuardError`，取消或卸载后迟到结果无效。`context` 提供 `signal` 和可选原始 `event`。

<demo src="__demos__/DialogGuardProtocol.zh-CN.tsx"></demo>
