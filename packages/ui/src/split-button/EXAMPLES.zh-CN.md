将一个主操作与一组相关菜单操作组合在同一个按钮组中。

默认选择菜单项后自动关闭，设置 `hideOnSelect={false}` 可在连续选择时保持菜单展开。两段按钮默认继承相同的 `variant`、`status` 和自定义颜色；禁用的分段复用 Button 禁用配色并关闭交互反馈，整体 `disabled` 同时移除组阴影，仅禁用菜单按钮会阻止菜单打开并关闭非受控的已展开菜单。

## 基础示例

### 基础用法

主按钮执行发布，右侧按钮展开菜单；菜单项提供稳定的 `value`，并展示无权限的禁用项。

<demo src="./__demos__/SplitButtonDemo.zh-CN.tsx"></demo>

## 外观与状态

### 视觉变体

统一展示 `default`、`outline`、`tonal`、`text` 四种变体。

<demo src="./__demos__/SplitButtonVariants.zh-CN.tsx"></demo>

### 禁用状态

对比整体禁用、仅主按钮禁用（`buttonProps.disabled`）、仅菜单按钮禁用（`triggerButtonProps.disabled`）。整体 `disabled` 优先，子按钮显式 `disabled: false` 不能解除整体禁用。

<demo src="./__demos__/SplitButtonDisabledActions.zh-CN.tsx"></demo>

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致，便于比较不同尺寸与语义状态的组合效果。

<demo src="./__demos__/SplitButtonAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 浮层与连续选择

演示 `placement="bottom-start"`、`offsetY={8}` 和 `popupMaxHeight={160}`，配合 `hideOnSelect={false}` 支持连续选择，页面显示最近选中的 `value`。

菜单触发按钮默认使用本地化的“更多操作”无障碍名称，可通过 `triggerButtonProps` 传入 `aria-label` 或 `aria-labelledby` 覆盖。主按钮位于阅读起点，菜单按钮位于阅读终点；菜单按钮支持上下方向键打开菜单并跳过禁用项，Home/End 定位首尾，Enter 选择，Escape 关闭并归还焦点。

<demo src="./__demos__/SplitButtonRepeatSelection.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义图标

通过 `icon` 渲染函数读取菜单 `open` 状态旋转箭头图标。

<demo src="./__demos__/SplitButtonCustomIcon.zh-CN.tsx"></demo>

## 交互与控制

### 受控展开

外部控制按钮调用 `event.stopPropagation()`，避免同一次点击冒泡到 `document` 后被判定为菜单外部点击。使用 `open` 与 `onOpenChange` 双向控制菜单；外部按钮、菜单触发器和选中关闭会同步更新状态。

<demo src="./__demos__/SplitButtonControlledMenu.zh-CN.tsx"></demo>

## 异步与动态数据

### 异步操作

`onClick` 为普通通知回调，组件不处理回调返回值，也不会自动切换加载状态。`buttonProps.loading` 由业务控制，异步操作建议在 `finally` 中恢复。

<demo src="./__demos__/SplitButtonAsyncAction.zh-CN.tsx"></demo>
