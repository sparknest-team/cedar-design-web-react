用于展示轻量级、非模态的全局反馈。

## 基础示例

### 基本使用

直接调用 `Message(...)` 或状态快捷方法创建全局提示。

<demo src="./__demos__/MessageBasicService.zh-CN.tsx"></demo>

## 外观与状态

### 消息状态

状态统一为 `default / primary / info / success / warning / danger`。函数方法使用 `Message.error(...)`，组件 `status` 使用标准语义 `danger`；普通提示直接调用 `Message(...)`，不提供 `normal` 别名。

<demo src="./__demos__/MessageStatuses.zh-CN.tsx"></demo>

### 视觉变体

五种变体分别是 `default`（实色）、`standard`（浅底加细描边）、`text`（文字）、`outline`（描边）和 `tonal`（浅底无描边）。

`onClose` / `onClosed` 通知回调抛错不会保留已关闭条目或空管理器宿主，资源清理独立于通知回调执行。

<demo src="./__demos__/MessageVariants.zh-CN.tsx"></demo>

### 外观组合

勾选「显示加载图标」后可按秒设置展示时长，示例默认 3 秒，输入 `0` 表示常驻，示例会换算为毫秒传入 `duration`。普通消息和加载提示都可单独开启 `overlay` 遮罩。遮罩不透明度从 `0`（全透明）到 `1`（完全不透明），示例预设为 `0.6`。

适用于操作结果的即时反馈。调整变体、状态，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

<demo src="./__demos__/MessageAppearance.zh-CN.tsx"></demo>

## 布局与排列

### 位置

支持 `top / center / bottom` 三种位置。

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。内容、图标与关闭按钮间距随阅读方向排列；方向切换不改变消息类型、计时或关闭语义。函数式调用遵循显式配置或文档方向。

<demo src="./__demos__/MessagePositions.zh-CN.tsx"></demo>

## 内容与展示

### 显示时长

`duration` 单位为毫秒，`0` 表示常驻；`Message.loading(...)` 默认常驻。仅有限正 `duration` 自动关闭，负数和非有限值不调度。

展示期限独立于 CSS 进出场动效。重启、悬停暂停、清理或卸载使旧计时回调失效，关闭状态在回调执行时再次检查；不会用动效 Token 修改业务展示时长。服务等待真实离场完成再清理和调用 `onClosed`；未挂载就 `close` / `clear` 的条目直接清理，此时服务 `onClosed` 仍报告完成。

启用减少动态效果时，关闭内置进出场过渡和装饰图标淡入，保留静态位置、颜色和展示时长；自定义图标动效由调用方适配。

<demo src="./__demos__/MessageDuration.zh-CN.tsx"></demo>

### 更新已有提示

同一挂载容器和位置内，相同 `id` 更新原实例，不创建重复 DOM。仅当 `resetOnUpdate` 为 `true` 时，更新会重新计算完整显示时长。

<demo src="./__demos__/MessageUpdateInPlace.zh-CN.tsx"></demo>

### 悬停暂停

`pauseOnHover` 会保存剩余时间，鼠标离开后从剩余时间继续，而不是重新开始完整时长。

<demo src="./__demos__/MessageHoverPause.zh-CN.tsx"></demo>

### 组件调用

声明式组件 `Message.Component` 适合由页面状态通过 `open` 与 `onOpenChange` 控制显示，并支持 `icon`、`action` 属性和完整开关生命周期。

`Message.Component` 的 `id`、`className`、`style`、`aria-*` 和原生事件回调透传到实际 `role="alert"` 消息区域；每个属性只应用一次，内部必需角色和样式类保留，组件 `onOpen` 等生命周期回调不会绑定为同名 DOM 事件。原生属性会随父级更新，内联（`popupContainer={false}`）与 Portal 模式使用同一规则。`dir` 继续决定消息的阅读方向。函数服务的 `id` 仍是更新同一消息的业务标识，不等同于组件的原生 DOM `id`。

<demo src="./__demos__/MessageInline.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义图标

通过 `icon` 属性传入自定义图标节点或渲染函数。

<demo src="./__demos__/MessageCustomIcon.zh-CN.tsx"></demo>

## 交互与控制

### 可关闭

设置 `closable` 开启关闭按钮，可通过 `closeButtonAriaLabel` 自定义关闭按钮无障碍名称。

<demo src="./__demos__/MessageClosable.zh-CN.tsx"></demo>

### Loading 与多实例

调用 `Message.loading(...)` 显示默认常驻的加载提示，操作完成后调用返回句柄的 `close()` 关闭。

<demo src="./__demos__/MessageLoading.zh-CN.tsx"></demo>

同一位置队列可同时堆叠展示多条消息，每条消息返回的句柄可独立关闭对应条目。

<demo src="./__demos__/MessageBatch.zh-CN.tsx"></demo>
