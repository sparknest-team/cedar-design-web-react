FieldDecorator 是 Input、Textarea、Select 与日期时间控件的展示外壳，负责边框、尺寸、浮动提示、前后缀和清除按钮；不管理输入值、表单校验或弹层开合。

- 三种变体：`outline`（默认）、`filled`、`standard`。消费者可以显式选择自己的默认变体。
- 五种尺寸：`xs / sm / md / lg / xl`，默认 `md`；具体高度使用设计系统 token。
- `hint` 默认为 `false`；Input 在 FormItem 已有外部标签时关闭浮动提示。
- 有内容且可编辑时才渲染清除按钮；`0` 算非空，`[]` 算空。默认在 hover/focus 时显示，触屏媒体条件下常驻。
- 默认按钮通过全局语言系统读取无障碍文案，不维护组件私有词典。
- 内容列尺寸使用 `ResizeObserver` 观察，支持前缀变化及隐藏容器重新显示；卸载时清理监听。

输入控件聚焦时不额外绘制外圈 outline，沿用各变体已有的边框、底线或背景聚焦反馈；适用于 Input、Textarea、Date 和 Time 等消费者。输入框、文本域和数字输入框的光标使用 `currentColor`（由 `--c-field-caret-color` 控制），与当前输入文字颜色一致；错误态不单独覆盖光标颜色。

## 基础示例

### 表单控件尺寸对照

切换五档 `size` 和三种字段变体，比较 Input、Button、Select、日期时间及其他单行表单控件的高度。Button 在这里固定使用 `outline`。DatePicker / TimePicker 是面板，此处使用带输入框的 Date / Time 字段。示例同时展示有值、可清空、标签删除与长标签多选；Select / Cascader 设置 `tagNowrap` 时保持同档高度，长标签文字省略、删除图标保留；标签行可横向滚动，清空按钮和箭头固定在外侧。被省略的标签正文支持悬停、键盘聚焦或点按查看完整文字，点外部或按 Esc 关闭，不改变选中值。可清空后恢复选中值重复比较。多行文本和允许换行的多选内容按内容撑高。

<demo src="./__demos__/ControlSizes.zh-CN.tsx"></demo>

## 外观与状态

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。

<demo src="./__demos__/Appearance.zh-CN.tsx"></demo>

## 加载与等待

### 共享字段加载

`loading` 控制共享字段加载状态；`loadingMode` 为 `"default"`（指示器）或 `"line"`（底部不定进度线），默认 `"default"`。渲染统一由 FieldDecorator 负责，不隐式改变 `disabled` / `readOnly`；需要禁止编辑时单独设置。

<demo src="./__demos__/FieldDecoratorLoading.zh-CN.tsx"></demo>
