返回按钮只触发 `onBack` 回调，不自动调用路由或浏览器历史。示例通过 Message 显示通知；真实返回目的地由调用方处理。原生按钮支持点击、Enter 和空格。

展示当前页面的标题、上下文和相关操作。组件不负责固定定位、背景等业务布局与皮肤能力，可通过 `className` / `style` 实现。

## 基础示例

### 基础用法

点击返回、关注或创建任务，查看对应的操作反馈。

<demo src="./__demos__/PageHeaderDemo.zh-CN.tsx"></demo>

## 内容与展示

### 面包屑与透明表面

将面包屑放在标题上方，通过外层决定背景。

<demo src="./__demos__/PageHeaderSurface.zh-CN.tsx"></demo>

### 完整结构

查看项目负责人、团队和统计数据，并通过页头关注项目或创建任务。

<demo src="./__demos__/PageHeaderComplete.zh-CN.tsx"></demo>
