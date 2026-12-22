在有限数值范围内选择单值或区间，支持通过 `value` 与 `onValueChange` 受控管理数值。

在原生 `dir="auto"` 或 `<bdi>` 作用域中，文本方向变化后，滑块的位置和左右方向键会随之更新。水平滑块也会跟随所在 ShadowRoot 或祖先容器的阅读方向同步调整。

## 基础示例

### 基础用法

<demo src="./__demos__/SliderDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

## 布局与排列

### 垂直方向

父容器提供 300px 高度，单值与范围分别回写。上移增大、下移减小；范围两端仍不能交叉，不提供独立的 `reverse` 属性。

<demo src="./__demos__/SliderVerticalDemo.zh-CN.tsx"></demo>

## 内容与展示

### 触控提示与定制

通过 `showTooltip` 控制提示显示时机，或通过 `renderButton` 自定义滑块拇指内容。

<demo src="./__demos__/SharedHandles.zh-CN.tsx"></demo>

## 交互与控制

### 交互状态切换

适用于连续区间内的数值调整。在同一实例上切换 `disabled`、`readOnly` 与 `status="danger"` 错误状态观察交互变化；控制区始终可用以便随时恢复编辑，错误外观本身不会触发表单校验。

编辑方式依次取字段、FormItem、Form 的 `editMode`，默认 `direct`。弹出编辑时确认保存草稿、取消保留原值，需要校验保存操作时可使用 `beforeCommit`。`emptyValue` 可显式设为 `null`（或 `() => null`），清空时原样提交 `null`。

步长按 `min` 的十进制网格对齐，保留精确端点和范围约束；`formatTooltip` 仅改变提示文本而不改变数值模型。

<demo src="./__demos__/InteractionStates.zh-CN.tsx"></demo>

### 刻度、标记和数字输入

配合 `step`、`marks`、`showTicks` 与 `showInput` 展示步长刻度、位置标记及联动数字输入框。

<demo src="./__demos__/KeyboardInputs.zh-CN.tsx"></demo>

### 受控与非交叉范围

受控模式下仅在父组件更新 `value` 后改变显示位置；双拇指 `range` 模式下两端点保持有序且不会交叉。

<demo src="./__demos__/ControlledRange.zh-CN.tsx"></demo>

### 指针交互的取消收尾

每次有效指针 `onStart` 都会配对触发一次 `onEnd`，包括拖动途中因切换 `disabled`、`readOnly`、边界／步长／方向变化、丢失指针捕获或卸载而取消的情况。`onEnd` 携带该次手势最后的提案值（未产生变更时为起始值）；取消仅结束当前手势，不回滚此前已发出的 `onValueChange` 提议，是否接受仍由父级状态决定。

<demo src="./__demos__/InteractionSession.zh-CN.tsx"></demo>
