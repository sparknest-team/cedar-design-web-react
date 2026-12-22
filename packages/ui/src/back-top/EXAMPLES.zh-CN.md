滚动页面或指定容器的回顶按钮，支持原生键盘操作。

## 基础示例

### 基础用法

当目标容器滚动距离达到 `visibleHeight` 阈值后显示回顶按钮。

<demo src="./__demos__/BackTopDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义位置

通过 `right`、`bottom` 与 `popupContainer` 定制按钮偏移位置和挂载容器。

<demo src="./__demos__/BackTopPosition.zh-CN.tsx"></demo>

## 交互与控制

### 切换滚动容器

通过 `targetContainer` 动态指定需要监听和回顶的局部滚动容器。

<demo src="./__demos__/BackTopSwitch.zh-CN.tsx"></demo>

### 自定义内容与事件

通过 `children` 自定义按钮内部非交互内容，并通过 `onClick` 监听激活事件。

<demo src="./__demos__/BackTopContent.zh-CN.tsx"></demo>

## 生命周期与边界

### 调度生命周期

示例使用 React 19.2 的 Activity。滚动期间切换目标或停用组件会清理旧动画，已停用实例上保留的 `scrollToTop` 命令不会重放旧滚动。

<demo src="./__demos__/BackTopLifecycle.zh-CN.tsx"></demo>
