通过锚点可快速找到信息内容在当前页面的位置。

## 基础示例

### 基础用法

点击目录，定位到独立滚动容器中的章节。

<demo src="./__demos__/AnchorDemo.zh-CN.tsx"></demo>

## 布局与排列

### 固钉位置

滚动内容或点击目录后，比较固钉顶部距离。

<demo src="./__demos__/AnchorAffix.zh-CN.tsx"></demo>

## 内容与展示

### 无轴线模式

设置 `showLine={false}` 可隐藏左侧轴线，活动背景仍可通过 `showBackground` 独立显示。

<demo src="./__demos__/AnchorIndicators.zh-CN.tsx"></demo>

### 是否改变hash

设置 `changeHash={false}` 时，点击锚点仅执行容器定位而不改变页面地址片段。

<demo src="./__demos__/AnchorHash.zh-CN.tsx"></demo>

## 生命周期与边界

### 锚点滚动偏移量

通过 `boundary` 定制目标与滚动容器之间的对齐位置或像素偏移量。

<demo src="./__demos__/AnchorBoundary.zh-CN.tsx"></demo>

### 滚动消费者生命周期

连续定位、停用或切换滚动容器与 `boundary` 时，会取消上一次未完成的滚动动画。

<demo src="./__demos__/AnchorLifecycle.zh-CN.tsx"></demo>
