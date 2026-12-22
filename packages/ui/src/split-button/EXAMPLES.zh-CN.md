将一个主操作与一组相关菜单操作组合在同一个按钮组中。

默认选择菜单项后自动关闭，设置 `hideOnSelect={false}` 可在连续选择时保持菜单展开。两段按钮默认继承相同的 `variant`、`status` 和自定义颜色；禁用的分段复用 Button 禁用配色并关闭交互反馈，整体 `disabled` 同时移除组阴影，仅禁用菜单按钮会阻止菜单打开并关闭非受控的已展开菜单。

## 基础示例

### 基础用法

主按钮执行主要操作，右侧触发按钮展开附加菜单；菜单项提供稳定的 `value`，并可按权限单独禁用。

<demo src="./__demos__/SplitButtonDemo.zh-CN.tsx"></demo>

## 外观与状态

### 视觉变体

统一展示 `default`、`outline`、`tonal`、`text` 等视觉变体下两段按钮的外观表现。

<demo src="./__demos__/SplitButtonVariants.zh-CN.tsx"></demo>

### 禁用状态

对比整体禁用、仅主按钮禁用（`buttonProps.disabled`）、仅菜单按钮禁用（`triggerButtonProps.disabled`）。整体 `disabled` 优先，子按钮显式 `disabled: false` 不会解除整体禁用。

<demo src="./__demos__/SplitButtonDisabledActions.zh-CN.tsx"></demo>

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致，便于比较不同尺寸与语义状态的组合效果。

<demo src="./__demos__/SplitButtonAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 浮层与连续选择

通过 `placement` 设置附加菜单的弹出方位，配合 `hideOnSelect={false}` 支持在菜单保持打开的状态下连续选择操作项。

菜单触发按钮默认使用本地化的“更多操作”无障碍名称，可通过 `triggerButtonProps` 传入 `aria-label` 或 `aria-labelledby` 覆盖。主按钮位于阅读起点，菜单按钮位于阅读终点；菜单按钮支持上下方向键打开菜单并跳过禁用项，Home/End 定位首尾，Enter 选择，Escape 关闭并归还焦点。

<demo src="./__demos__/SplitButtonRepeatSelection.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义图标

通过 `icon`（或 `renderIcon`）读取菜单 `open` 状态，自定义展开与收起时的触发图标。

<demo src="./__demos__/SplitButtonCustomIcon.zh-CN.tsx"></demo>

## 交互与控制

### 受控展开

使用 `open` 与 `onOpenChange` 受控管理菜单展开状态；外部控制按钮、菜单触发器和选中关闭都会同步请求状态更新。

<demo src="./__demos__/SplitButtonControlledMenu.zh-CN.tsx"></demo>

## 异步与动态数据

### 异步操作

`onClick` 为普通点击通知回调，组件不会等待异步返回值或自动切换加载态。可通过 `buttonProps={{ loading }}` 控制主按钮加载状态，并在 `finally` 中恢复；主按钮执行异步任务期间，附加菜单仍可独立操作。

<demo src="./__demos__/SplitButtonAsyncAction.zh-CN.tsx"></demo>
