用于信息的选择、筛选、分类。用户通过标签进行信息反馈和交互操作。

## 基础示例

### 基础用法

标签的基本用法与常用预设颜色。

<demo src="./__demos__/TagBasicLabels.zh-CN.tsx"></demo>

## 外观与状态

### 标签的颜色

提供多种预设色彩的标签样式，通过 `color` 设置预设色或自定义色值，必要时配合 `textColor` 保证文字对比度。

<demo src="./__demos__/TagCustomColors.zh-CN.tsx"></demo>

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置（`variant`、`status`、`size`、`shape` 等）和内容保持一致。`color` 与 `status` 同时设置时 `color` 优先。

<demo src="./__demos__/TagAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 可选中

设置 `checkable` 开启点击与键盘（Space / Enter）选中交互；支持通过 `value` 与 `onValueChange` 受控管理，或使用 `defaultValue` 初始化非受控状态。`loading` 状态下阻止选中切换。

<demo src="./__demos__/TagControlledCheck.zh-CN.tsx"></demo>

### 带图标的标签

通过 `icon` 属性在标签中加入前置图标。

<demo src="./__demos__/TagIcons.zh-CN.tsx"></demo>

## 交互与控制

### 可关闭标签

通过 `closable` 控制标签是否可关闭，关闭时触发 `onClose` 与 `onShowChange`；也可通过受控 `show` 属性管理标签的显示或隐藏，隐藏时保留淡出过渡。

<demo src="./__demos__/TagDemo.zh-CN.tsx"></demo>

### 动态编辑标签

结合受控列表与输入框，动态添加和删除标签。

<demo src="./__demos__/TagDynamicList.zh-CN.tsx"></demo>

### 加载中状态

通过 `loading` 展示标签的加载等待状态。

<demo src="./__demos__/TagBusyControl.zh-CN.tsx"></demo>
