无视觉样式的锚点浮层基础组件，统一负责触发、定位、挂载、层级和打开状态。业务提示优先使用 Tooltip，结构化内容使用 Popover，命令选择使用 Menu；只有构建新的浮层组件时才直接使用 Trigger。

更换或清空浮层引用，以及卸载组件时，会移除旧窗口的滚动监听；关闭或解绑后，尚未执行的定位和滚动关闭任务不会影响后续打开的浮层。`mouseEnterDelay`／`mouseLeaveDelay` 是交互请求延迟，独立于 CSS 进出时长；取消、替换或卸载后，旧已出队回调不会提交。连续点击两个独立触发器时，先关闭之前的顶层浮层，再打开新的浮层；嵌套子浮层仍视为父层内部。受控 `open` 只通过 `onOpenChange` 发出开关请求，调用方仍可决定是否接受。

## 基础示例

### 基础用法

自定义弹层主题时，把变量设在弹层实际挂载的容器上。切换点击和右键触发，可观察锚点与指针位置。

<demo src="./__demos__/TriggerDemo.zh-CN.tsx"></demo>

## 布局与排列

### 方位与箭头

`placement` 是首选方位，`autoFitPosition` 默认为 `true` 时最终方位可能随可视空间翻转；它不是物理坐标。`top-start` 与 `top-left` 不是同一种枚举：前者是锚点方位及沿边对齐，后者是容器角落。`top` / `bottom` 的 `start` / `end` 随阅读方向镜像；`left` / `right` 仍是物理方位，纵向 `start` / `end` 维持上下语义。

<demo src="./__demos__/TriggerPlacement.zh-CN.tsx"></demo>

## 交互与控制

### 受控状态与偏移

`popupOffset` 是沿 `placement` 主轴向外的距离；`popupTranslate` 是屏幕 x/y 轴上的附加平移。通过受控 `open` 与 `onOpenChange` 可以决定是否接受关闭请求，也可通过实例方法关闭浮层。内置 CSS 过渡遵循 `prefers-reduced-motion: reduce`，关闭过渡不改变最终显隐、展开状态及事件语义。

<demo src="./__demos__/TriggerControlled.zh-CN.tsx"></demo>
