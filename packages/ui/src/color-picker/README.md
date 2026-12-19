# ColorPicker 颜色选择器

设置 `hideTrigger={false}`，通过函数子元素渲染自定义触发器。将参数 `describedBy` 传给按钮的 `aria-describedby`，即可关联提示和表单错误。触发器参数类型为 `ColorPickerTriggerSlotProps`。

从 `@cedar-design/ui-react/color-picker` 导入 `ColorPickerRGB`、`ColorPickerHSV` 和颜色数据类型 `ColorPickerColor`（包根也导出同名类型）。

[完整示例](./__demos__/ColorPickerDemo.zh-CN.tsx)

调色面板的 Hex/RGB 菜单用于切换输入方式，`format` 仍决定 ColorPicker 发出的颜色值格式。

触发按钮、面板控件和格式菜单均使用最近一层 ConfigProvider 的 `prefixCls`，包括传送到其他容器的面板。自定义样式使用对应的类名前缀。

使用 `onValueChange` 回填受控值。同时传入两个回调时，先触发 `onValueChange(value)`，再触发 `onChange(value)`。

[API 参考](API.zh-CN.md)
