## 基础示例

### 基本用法

典型的页面布局组合，包含顶栏、内容区、侧栏与底栏。

<demo src="./__demos__/BasicLayout.zh-CN.tsx"></demo>

## 布局与排列

### 固定头尾与独立滚动

设置容器高度并对内容区域开启 scrollable，scrollTo 支持坐标和原生滚动选项。

<demo src="./__demos__/ScrollableContent.zh-CN.tsx"></demo>

### 侧栏位置与折叠模式

placement 自动调整侧栏位置和箭头方向；width 模式改变内容可用宽度，transform 模式保留内容宽度，零宽度折叠时仍保留边缘展开按钮。

<demo src="./__demos__/SiderOptions.zh-CN.tsx"></demo>

## 内容与展示

### 可伸缩侧边栏

通过 resizeDirections 开启侧边栏拖拽调宽。

<demo src="./__demos__/ResizableSider.zh-CN.tsx"></demo>

### 侧栏折叠

通过 collapsed 与 onCollapsedChange 控制侧栏折叠，也可使用 defaultCollapsed 设置非受控初始状态。

<demo src="./__demos__/CollapsibleSider.zh-CN.tsx"></demo>

## 更多示例

### 工作区布局

组合局部前缀类名、可折叠调宽侧栏与滚动内容区的工作区布局。

<demo src="./__demos__/WorkspaceLayoutDemo.zh-CN.tsx"></demo>

### 嵌入侧栏断点

在独立视口容器中预览 breakpoint 窄屏自动折叠行为。

<demo src="./__demos__/SiderBreakpointFrame.zh-CN.tsx"></demo>
