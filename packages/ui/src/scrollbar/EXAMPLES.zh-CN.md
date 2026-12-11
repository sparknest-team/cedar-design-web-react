## 基础示例

### 基础用法

用 Tab 聚焦视口，再用方向键或翻页键滚动。

<demo src="./__demos__/ScrollbarDemo.zh-CN.tsx"></demo>

## 外观与状态

### 滚动条类型与视口

横向或纵向滚动内容，观察沿视口边缘显示的轨道。

<demo src="./__demos__/ScrollbarType.zh-CN.tsx"></demo>

## 生命周期与边界

### 滑块拖动生命周期

拖动时停用视口，然后重新激活并开始新手势。

<demo src="./__demos__/ScrollbarThumbLifecycle.zh-CN.tsx"></demo>

### 调整视口高度

拖动滑块或点击轨道，观察滚动位置。改变视口高度会结束旧拖动。

<demo src="./__demos__/ScrollbarDrag.zh-CN.tsx"></demo>

### 消费者滚动坐标

使用原生坐标跳转与复位。RTL 下使用浏览器原生横向坐标。

<demo src="./__demos__/ScrollbarCoordinates.zh-CN.tsx"></demo>

### 显示状态与已保存的滚动命令

示例使用 React 19.2 的 Activity。保存实例引用后，隐藏或卸载视口，再尝试用原引用滚动。恢复同一个视口后，可以继续用原引用滚动。

<demo src="./__demos__/ScrollbarLifecycle.zh-CN.tsx"></demo>
