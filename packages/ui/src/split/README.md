# Split 面板分割

拖动分隔条，或聚焦后按方向键调整。按住 Shift 时每次调整 50 像素；Home 和 End 分别移动到允许的下限和上限。比例或百分比输入会返回数值比例，像素输入返回像素字符串。可用 size 和 onSizeChange 控制状态，也可用 defaultSize 设置初始值。

`first`、`second` 分别接收两栏内容。设置 `orientation="vertical"` 后，第一栏位于上方，使用上下方向键调整。横向布局中，增长方向跟随当前阅读方向。`ariaLabel` 为分隔条提供名称，原生根元素属性透传给 `component` 指定的元素。

`min` 与 `max` 可混合使用比例和像素。容器尺寸变化时重新计算可用范围；上下限交叉时采用容器内的下限。拖动依次触发 `onMoveStart`、`onMoving` 和 `onMoveEnd`。切换方向、修改范围或禁用组件会结束当前拖动。`resizeTrigger` 可替换手柄内容，`resizeTriggerIcon` 可单独替换图标。
