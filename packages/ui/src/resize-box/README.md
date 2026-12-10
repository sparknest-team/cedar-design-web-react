# 面板尺寸

拖动右边缘，或聚焦边缘后用方向键调整宽度。按住 Shift 时每次调整 50 像素，Home 将尺寸设为零。

## 尺寸与事件

宽高使用当前盒模型下的 CSS 像素。受控宽高分别搭配 `onWidthChange` 和 `onHeightChange`。每个物理边缘提供可聚焦的 spinbutton 和本地化像素值。`directions` 传空数组会移除所有手柄。RTL 下左右边缘仍保持物理方向。

拖动开始时触发 `onMovingStart(event)`，拖动中通过 `onMoving({ width, height }, event)` 请求新尺寸，释放或取消时触发 `onMovingEnd(event)`。用键盘调整时会触发尺寸更新。可以用 `resizeTrigger(direction)` 自定义手柄内容，或用 `resizeTriggerIcon(direction)` 替换图标。
