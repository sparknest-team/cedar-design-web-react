从容器一侧滑出的侧边抽屉面板，支持声明式受控/非受控渲染、`Drawer.open` 命令式调用以及可取消的 `beforeClose` 关闭守卫。

默认头部渲染自定义 `title` 节点时会自动生成唯一标题 ID 关联对话框，`Drawer.open` 的文本或渲染函数标题遵循同一规则；显式 `ariaLabel` 优先，字符串 `title` 也可提供可访问名称。当设置 `header={false}` 或传入自定义 `header` 节点替换默认头部时，请显式传入 `ariaLabel`。

`DrawerConfig` 支持与组件一致的 `dir`、`ariaLabel`、`closeButtonAriaLabel`、`overlayAnimationName` 及 `onGuardError(error, action)` 异常回调；更新关闭守卫不会重新打开已关闭的抽屉。

## 基础示例

### 基础用法

<demo src="./__demos__/DrawerDemo.zh-CN.tsx"></demo>

## 尺寸与定位

### 抽屉尺寸与方向

继承最近的 `dir="ltr|rtl"`，支持运行时切换与局部覆盖。抽屉 `placement` 的 `left` / `right` 保持物理侧，标题、内容和底部动作继承阅读方向；左右位置使用 `width`，上下位置使用 `height`。

<demo src="./__demos__/Placement.zh-CN.tsx"></demo>

### 挂载位置

`popupContainer` 支持选择器字符串、DOM 元素或 `false`（保留在当前组件树位置原地渲染）。

<demo src="./__demos__/Container.zh-CN.tsx"></demo>

## 内容与嵌套

### 嵌套抽屉

<demo src="./__demos__/Nested.zh-CN.tsx"></demo>

### 自定义节点

<demo src="./__demos__/Custom.zh-CN.tsx"></demo>

### 上下分割线

打开面板后，分别切换 `topDivider` 与 `bottomDivider` 对比上、下分割线，默认均关闭。

<demo src="./__demos__/Dividers.zh-CN.tsx"></demo>

### 函数调用

<demo src="./__demos__/Programmatic.zh-CN.tsx"></demo>

## 关闭与异步控制

### 关闭守卫

`beforeClose({ action }, done, context)` 可返回布尔值、`Promise` 或调用 `done` 拦截关闭请求；等待期间自动展示加载反馈并标记 `aria-busy`。

<demo src="./__demos__/Guard.zh-CN.tsx"></demo>
