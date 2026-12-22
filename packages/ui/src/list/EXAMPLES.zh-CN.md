基础的列表展示组件，可承载文字、图片、段落与操作项，常用于结构化数据展示页面。

## 基础示例

### 基础用法

<demo src="./__demos__/ListBasic.zh-CN.tsx"></demo>

## 外观与状态

### 不同尺寸

<demo src="./__demos__/ListSize.zh-CN.tsx"></demo>

## 内容与布局

### 前缀与后缀

<demo src="./__demos__/ListPrefixSuffix.zh-CN.tsx"></demo>

### 自定义内容

<demo src="./__demos__/ListActions.zh-CN.tsx"></demo>

## 滚动与虚拟列表

### 容器滚动

<demo src="./__demos__/BoundedScroll.zh-CN.tsx"></demo>

### 无限长列表

<demo src="./__demos__/WindowedList.zh-CN.tsx"></demo>

### 虚拟定位

<demo src="./__demos__/ListDemo.zh-CN.tsx"></demo>

## 生命周期

### 保留命令与 KeepAlive 生命周期

此示例使用 React 19.2 的 Activity 隐藏和恢复列表。可恢复原来的滚动位置，也可在显示时发出新的定位命令。

<demo src="./__demos__/ListLifecycle.zh-CN.tsx"></demo>
