带触发器的表单颜色字段，内部封装 `ColorPicker` 取色面板，通过 `value` 与 `onValueChange`（或非受控 `defaultValue`）管理颜色值。若只需无触发器的独立取色面板，请直接使用 `ColorPicker`。

省略 `disabled` 或 `readOnly` 时自动继承外层 `FormItem` 与 `Form` 的状态，显式传入 `false` 可覆盖对应继承值；禁用或只读状态下无法打开取色面板或修改颜色。默认触发器为原生按钮，支持 `Tab`、`Enter` 和空格键激活，传入的 `id` 挂载在该按钮上以关联表单标签，`aria-label` 或 `aria-labelledby` 优先于默认的标签组合名称；使用自定义触发器子节点时请自行提供可访问名称与键盘交互。

## 基础示例

### 基本用法

点击颜色触发器打开取色面板，结合 `showText` 与 `showPreset` 展示色值文本和预设色板。

<demo src="./__demos__/ColorFieldDemo.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后并排展示全部可选值，其余配置与共享色值保持一致，便于比较不同尺寸与语义状态下的外观表现。

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

### 尺寸

支持 `xs`、`sm`、`md`、`lg`、`xl` 五档触发器尺寸。

<demo src="./__demos__/ColorSizes.zh-CN.tsx"></demo>
