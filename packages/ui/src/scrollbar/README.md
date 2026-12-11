# Scrollbar 滚动条

原生属性、`style`、`className` 和 `tabIndex` 应用于内层滚动视口。用 `outerClass` 与 `outerStyle` 设置外层。轨道沿视口定位。使用 `track` 在视口外预留空间，或使用默认的 `embed` 将轨道贴合视口。

点击轨道会按一个滑块长度移动。拖动在抬起指针、窗口失焦或滑块几何变化时结束。监听 `onScroll` 可获得原生滚动事件。提供 `tabIndex={0}` 和可读名称，使键盘用户可聚焦并使用浏览器的原生滚动操作。

实例公开 `containerRef`、`scrollTo`、`scrollTop` 与 `scrollLeft`。0 是有效坐标。RTL 的横向坐标遵循浏览器原生值，Chromium 中可能为负数。对象形式的滚动选项直接传给原生方法。
