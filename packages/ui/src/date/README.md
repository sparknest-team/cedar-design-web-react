# Date 日期选择

- [日期文本输入](__demos__/DateTextEntry.zh-CN.tsx)
- [今日标记与范围选择](__demos__/DateCurrentRange.zh-CN.tsx)
- [响应式日期面板](__demos__/ResponsiveDatePanels.zh-CN.tsx)

通过 `valueFormat="timestamp"` 保存毫秒时间戳，或通过 `valueFormat="Date"` 保存日期对象。如果用 `0` 表示空值，把它加入 `emptyValues` 并设置 `emptyValue={0}`。[日期模型格式](__demos__/DateModelFormats.zh-CN.tsx)

[日期选择边界](__demos__/DateSelectionLimits.zh-CN.tsx)

[受控关闭被拒绝](__demos__/RejectedClose.zh-CN.tsx)

[快捷选项与受控日历视口](__demos__/DateFieldTools.zh-CN.tsx)

[字段示例](__demos__/DateExample.zh-CN.tsx)

受控字段和独立面板可用 `onValueChange(value)` 更新选值；需要解析后的日期和显示文本时使用 `onChange(value, dates, texts)`。同时提供两个回调时，选值更新先触发。

从 `@cedar-design/ui-react/date` 导入 `Date`、`DatePicker`、`dateProps` 和 `datePickerProps`。独立使用日期控件时导入 `@cedar-design/ui-react/date/style`。

单日期面板默认点击「此刻」即提交当天日期。设置 `disableConfirm={false}` 后，「此刻」只更新草稿，点击「确定」才提交。多选模式会隐藏「此刻」，单选模式可通过 `showNowButton={false}` 隐藏。

在直接编辑模式下，`openTriggerTarget="icon"` 将鼠标打开面板的区域限定为触发图标。键盘用户仍可在输入框中按向下方向键打开面板。默认的 `"field"` 模式也支持选中文字进行复制。 [完整打开区域示例](__demos__/OpenTriggerTarget.zh-CN.tsx)

[受控弹层位置](__demos__/PopupPlacement.zh-CN.tsx)

`Date` 提供可输入日期的字段。使用 `format` 指定界面格式，使用 `valueFormat` 指定模型格式。通过 `emptyValue={() => null}` 可使清空操作提交 `null`。该函数在执行清空时调用。[完整日期字段示例](./__demos__/DateFieldDemo.zh-CN.tsx)

`Date.Picker` 和 `DatePicker` 是同一个独立日历面板。面板默认选中即提交；传入 `disableConfirm={false}` 可先预览再确认。通过 `dayStartOfWeek` 设置每周第一天，0 为星期日，6 为星期六。[完整面板示例](./__demos__/DatePickerDemo.zh-CN.tsx)

各日历独立使用自己的周起始日。月份名称按当前语言显示，包含月份名称的 `valueFormat` 使用稳定的英文模型值。[语言与周起始日隔离示例](./__demos__/DateLocaleIsolation.zh-CN.tsx)

字段和独立面板可分别配置默认值。例如，`Date.setPropsDefaults({ placeholder: "选择送达日" })` 配置字段占位文本，`DatePicker.setPropsDefaults({ shortcutsPosition: "right" })` 配置面板快捷项位置。显式传入的属性优先。给对应键传入 `undefined` 可恢复原始默认值。

## DatePicker

点击日历标题中的年份或月份可以跳转。先选年份，再选月份，最后选择配送日期。

[面板配置与交互示例](__demos__/DatePickerOptions.zh-CN.tsx)

[单日期与范围面板快捷选项](__demos__/DatePanelTools.zh-CN.tsx)

[独立面板示例](__demos__/DatePickerExample.zh-CN.tsx)

[组合跨日配送时间](./__demos__/DeliveryDateTimeUtilities.zh-CN.tsx)

## 自定义字段按钮

直接编辑时，`renderSuffixIcon` 接收 `focus` 和 `popupOpen`，返回原生打开按钮中的内容。`renderClearIcon` 提供 `buttonProps`，也可调用 `clear(event)`。[自定义打开与清空按钮](./__demos__/DateFieldIcons.zh-CN.tsx)

## 自定义已选内容

`renderSelected` 可在直接编辑时替换字段默认输入框。实例的 `focus()` 会聚焦已有名称的日历按钮。按 Enter 打开面板。[自定义已选内容](./__demos__/DateSelectedSummary.zh-CN.tsx)

## 自定义触发器

直接编辑时，`renderTrigger` 可替换整个字段触发器。将返回的 `buttonProps` 传给原生按钮，以保留字段名称、键盘操作和面板关联。回调还提供 `value`、`text` 和 `open`。[自定义触发器](__demos__/CustomDateTrigger.zh-CN.tsx)
