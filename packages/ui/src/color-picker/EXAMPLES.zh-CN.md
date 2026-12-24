颜色选择**面板**（默认无触发器，`hideTrigger={true}`）；带输入框的表单字段请使用 `Color`。

`FormItem` 的错误描述会关联到内嵌面板或内置触发按钮，并保留已有的 `aria-describedby`。设置 `hideTrigger={false}` 自定义触发器时，可通过函数 `children` 参数 `describedBy` 获取合并后的描述 ID 并绑定到实际交互元素上；请将表单标签关联的 `id` 设置在自定义交互元素本身，`ColorPicker` 自身的 `id` 在自定义触发模式下作用于弹层面板，若同时设置请使用不同值以避免弹层打开时出现重复 ID。

```tsx
<CColorPicker hideTrigger={false}>
  {({ describedBy }) => (
    <CButton aria-describedby={describedBy}>选择颜色</CButton>
  )}
</CColorPicker>
```

`FormItem` 标签未显式指定目标控件时，内嵌面板作为组（`role="group"`）关联表单标签，内置触发按钮则组合表单标签与本地化操作文字；传入的 `id` 位于内置按钮，标签目标与该 ID 一致时也会组合名称。显式 `aria-label` 或 `aria-labelledby` 优先；同一 `FormItem` 内包含多个字段时，请分别为各字段命名。

## 基础示例

### 基本用法

默认只渲染面板。

<demo src="./__demos__/Basic.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

### 禁用

<demo src="./__demos__/ColorPickerDisabled.zh-CN.tsx"></demo>

## 内容与展示

### 预设颜色和历史颜色

通过 `showPreset` 和 `showHistory` 开启预设颜色和历史颜色区域。历史和预设支持 HEX、带透明度的 HEX 以及 RGB / RGBA；选择时同时更新颜色和透明度，无效条目不会改变当前值。

`defaultValue` 只用于初始化。受控的 `value` 由父级决定；用户选择通过 `onValueChange` 提出更新，父级未接受时恢复当前受控颜色。外部状态同步不会触发 `onChange`。

<demo src="./__demos__/ColorPickerHistory.zh-CN.tsx"></demo>

## 数据与选项

### 颜色格式

通过 `format` 设置颜色值的格式，支持 `hex` 和 `rgb`。`format` 控制输出颜色的格式，并决定面板首次显示时的输入模式；面板内的格式切换只改变输入方式，后续更改 `format` 会改变输出格式，不会重置用户当前选择的输入模式，也不会单独触发 `onChange`。

<demo src="./__demos__/ColorPickerFormat.zh-CN.tsx"></demo>
