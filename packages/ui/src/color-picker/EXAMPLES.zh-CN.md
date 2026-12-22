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

<demo src="./__demos__/ColorPickerDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

### 禁用

<demo src="./__demos__/ColorPickerDisabled.zh-CN.tsx"></demo>

## 内容与展示

### 预设颜色和历史颜色

选择历史颜色会同时更新 RGB 和透明度。关闭「接受颜色更新」可观察受控值保持不变。

<demo src="./__demos__/ColorPickerHistory.zh-CN.tsx"></demo>

## 数据与选项

### 颜色格式

面板内的格式控件改变输入方式。外部「输出格式」控制下次颜色变化的值格式。

<demo src="./__demos__/ColorPickerFormat.zh-CN.tsx"></demo>
