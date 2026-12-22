展示容器内可容纳的项目，并将超出空间的项目折叠汇总到溢出提示中。

## 基础示例

### 基础用法

改变容器宽度或切换 `renderOverflow` 计数提示，通过 `onChange` 观察隐藏数量变化。

<demo src="./__demos__/OverflowListDemo.zh-CN.tsx"></demo>

## 布局与排列

### 折叠方向

通过 `from` 设置从逻辑起点或末尾开始折叠，结合 `dir="rtl"` 观察可见项；将 `min` 设为项目总数可保留全部项目。

<demo src="./__demos__/OverflowListDirection.zh-CN.tsx"></demo>
