将页面元素钉在滚动容器或视口的可视范围内，常用于长页面的导航、工具栏与辅助操作。

## 基础示例

### 基础用法

滚动有边框的区域，观察按钮固定到容器顶部。

<demo src="./__demos__/AffixDemo.zh-CN.tsx"></demo>

## 布局与排列

### 吸附方向、偏移与容器

分别滚动三个有边框的区域，对比顶部/底部吸附和不同偏移；每个预览独立通过 `target` 指定滚动容器。

<demo src="./__demos__/AffixBottomDemo.zh-CN.tsx"></demo>

## 交互与控制

### 吸附状态变化

向下滚动再返回顶部，通过 `onChange` 监听固定状态的变化。省略 `target` 时寻找最近可滚动祖先，找不到则监听 `window`；`offsetTop` 与 `offsetBottom` 也支持 CSS 长度。

<demo src="./__demos__/AffixChange.zh-CN.tsx"></demo>

### 禁用、CSS 模式与手动更新

固定后可通过 `disabled` 关闭吸附、切换 `cssMode` 原生粘性定位，或在布局变化后调用实例 `updatePosition()` 手动重新测量。

<demo src="./__demos__/AffixControls.zh-CN.tsx"></demo>
