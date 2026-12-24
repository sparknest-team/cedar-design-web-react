通过锚点可快速找到信息内容在当前页面的位置。

## 基础示例

### 基础用法

通过 `showBackground={false}` 关闭活动背景，并通过 `sublist` 组织多级锚点目录。

<demo src="./__demos__/AnchorDemo.zh-CN.tsx"></demo>

## 布局与排列

### 固钉位置

配合 `CAffix` 组件可以让锚点目录固定在页面视口之内。

<demo src="./__demos__/AnchorAffix.zh-CN.tsx"></demo>

## 内容与展示

### 无轴线模式

设置 `showLine={false}` 可隐藏左侧轴线，活动背景仍可独立显示。轴线和高亮位于阅读起点，链接缩进使用逻辑位置。

<demo src="./__demos__/AnchorIndicators.zh-CN.tsx"></demo>

### 是否改变hash

设置 `changeHash={false}` 时，点击锚点仅执行滚动定位而不改变浏览器地址栏片段。

<demo src="./__demos__/AnchorHash.zh-CN.tsx"></demo>

## 生命周期与边界

### 锚点滚动偏移量

通过 `boundary` 定制锚点目标在滚动容器中的对齐位置或像素偏移量。

<demo src="./__demos__/AnchorBoundary.zh-CN.tsx"></demo>

### 滚动消费者生命周期

连续点击、`Activity` 停用、卸载或切换 `scrollContainer` 与 `boundary` 时，会取消上一次未完成的滚动与测量帧；重新激活只重新绑定和测量，不恢复旧动画。

<demo src="./__demos__/AnchorLifecycle.zh-CN.tsx"></demo>
