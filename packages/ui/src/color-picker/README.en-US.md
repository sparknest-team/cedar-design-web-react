# ColorPicker

Set `hideTrigger={false}` and pass a function as children to render a custom trigger. Forward its `describedBy` argument to the button’s `aria-describedby` to associate hints and form errors with the button. The trigger scope type is `ColorPickerTriggerSlotProps`.

Import `ColorPickerRGB`, `ColorPickerHSV`, and `ColorPickerColor` from `@cedar-design/ui-react/color-picker` (also re-exported from the package root).

[Complete example](./__demos__/ColorPickerDemo.en-US.tsx)

Use the Hex/RGB menu to choose how to edit the color. The `format` prop still governs the value emitted by ColorPicker.

The trigger, inner controls and format menu use the `prefixCls` from the nearest ConfigProvider, including when the panel is portaled. Use the corresponding class prefix in your styles.

Use `onValueChange` to update the controlled value. If both callbacks are supplied, `onValueChange(value)` runs before `onChange(value)`.

[API reference](API.en-US.md)
