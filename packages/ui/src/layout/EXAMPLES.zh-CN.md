页面的基础布局框架，常与组件嵌套使用，构建页面整体布局。

## 基础示例

### 基本用法

典型的页面布局组合，包含顶栏、内容区、侧栏与底栏。

<demo src="./__demos__/BasicLayout.zh-CN.tsx"></demo>

## 布局与排列

### 固定头尾与独立滚动

设置容器高度并对内容区域开启 `scrollable`，实例方法 `scrollTo` 支持坐标和原生滚动选项。

<demo src="./__demos__/ScrollableContent.zh-CN.tsx"></demo>

### 侧栏位置与折叠模式

`placement` 自动调整侧栏位置和箭头方向；`width` 模式改变内容可用宽度，`transform` 模式保留内容宽度，零宽度折叠时仍保留边缘展开按钮且隐藏内容不可聚焦。`breakpoint` 在挂载后订阅视口窄屏状态并按需请求折叠。

<demo src="./__demos__/SiderOptions.zh-CN.tsx"></demo>

## 内容与展示

### 可伸缩侧边栏

通过 `resizeDirections` 开启侧边栏鼠标拖拽放大缩小，折叠时自动移除伸缩手柄并在重新展开后恢复最近一次调整宽度。

<demo src="./__demos__/ResizableSider.zh-CN.tsx"></demo>

### 侧栏折叠

通过受控 `collapsed` 与 `onCollapsedChange` 控制侧栏折叠，也可使用 `defaultCollapsed` 设置非受控初始状态。

<demo src="./__demos__/CollapsibleSider.zh-CN.tsx"></demo>
