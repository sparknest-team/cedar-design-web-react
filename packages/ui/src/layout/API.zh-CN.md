## API

从 `@cedar-design/ui-react`（或子路径 `@cedar-design/ui-react/layout`）导入 `Layout`、`LayoutHeader`、`LayoutContent`、`LayoutFooter`、`LayoutSider` 及公开类型；按需加载样式时导入 `@cedar-design/ui-react/layout/style`。同时支持 `Layout.Header`、`Layout.Content`、`Layout.Footer`、`Layout.Sider` 复合组件写法。

### Layout Props

`Layout` 使用原生 `<section>` 组织页面区域，挂载后的后代 `LayoutSider` 会自动向最近的外层 `Layout` 注册横向侧栏布局。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `scrollable` | 自身作为原生滚动容器并启用键盘滚动焦点（显式传入的 `tabIndex` 优先）；需约束高度 | `boolean` | `false` |
| `hasSider` | 强制开启横向侧栏弹性布局；可用于 SSR 首屏预设，客户端挂载后也会自动识别后代 `LayoutSider` | `boolean` | `false` |

| 组件 | 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- | --- |
| `LayoutContent` | `scrollable` | `boolean` | `false` | 自身作为原生滚动容器并参与键盘滚动聚焦 |
| `LayoutHeader` / `LayoutFooter` / `LayoutSider` | `bordered` | `boolean` | `false` | 显示与内容相邻的分隔边框 |
| `LayoutSider` | `placement` | `'left' \| 'right'` | `'left'` | 侧栏物理方位，自动处理默认箭头朝向；`reverseArrow` 仍兼容叠加 |
| `LayoutSider` | `collapseMode` | `'width' \| 'transform'` | `'width'` | 折叠时直接收缩容器可用宽度，或保留展开宽度并平移裁切 |

`Layout`、`LayoutContent`、`LayoutSider` 均支持原生 `onScroll` 回调及 `ref` 上的 `scrollTo(options: ScrollToOptions)` / `scrollTo(x: number, y: number)` 方法；`LayoutSider` 默认滚动其内部内容节点。`width` 支持数字像素或 CSS 长度字符串；百分比宽度与 `transform` 模式组合不推荐，建议使用 `px` / `rem` 等确定长度。

内置折叠触发器使用原生 `<button type="button">`，支持 `Tab`、`Enter` 和空格键；`collapsedWidth={0}` 时隐藏视口自动标记为 `inert`，展开入口仍保留在侧栏边缘。自定义 `trigger` 渲染函数应仅返回展示节点，避免嵌套另一个 `<button>`。

### LayoutHeader Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `bordered` | 显示与内容区相邻的底边框 | `boolean` | `false` |

### LayoutContent Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `scrollable` | 内容区自身原生滚动并启用键盘滚动焦点（显式 `tabIndex` 优先）；需约束高度 | `boolean` | `false` |

### LayoutFooter Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `bordered` | 显示与内容区相邻的顶边框 | `boolean` | `false` |

### LayoutSider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `bordered` | 显示与内容相邻的分隔边框 | `boolean` | `false` |
| `placement` | 物理侧栏位置；RTL 阅读方向下不交换 `left` / `right` | `'left' \| 'right'` | `'left'` |
| `collapseMode` | `'width'` 改变可用宽度；`'transform'` 保留展开内容宽度并平移裁切 | `'width' \| 'transform'` | `'width'` |
| `collapsed` | 受控折叠状态；传入时等待父级回写更新 | `boolean` | `undefined` |
| `defaultCollapsed` | 非受控初始折叠状态 | `boolean` | `false` |
| `collapsible` | 显示默认折叠触发器；不禁止外部受控折叠或响应式断点折叠 | `boolean` | `false` |
| `width` | 展开基准宽度；有限非负像素数或非空 CSS 宽度字符串 | `number \| string` | `200` |
| `collapsedWidth` | 折叠宽度；有限非负像素数，设为 `0` 时内部内容设为 `inert` 并保留恢复入口 | `number` | `48` |
| `reverseArrow` | 反转默认折叠箭头；`placement="right"` 时也会自动反转 | `boolean` | `false` |
| `breakpoint` | 挂载后按所属文档视口窄屏状态请求折叠，动态变更配置立即重算 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | `undefined` |
| `resizeDirections` | 使用 `ResizeBox` 替换默认容器；物理边数组，折叠时自动移除手柄 | `ResizeBoxDirection[]`<br>`ResizeBoxDirection: 'left' \| 'right' \| 'bottom' \| 'top'` | `undefined` |
| `hideTrigger` | 开启 `collapsible` 时隐藏内置触发器，由调用方提供恢复入口 | `boolean` | `false` |

### LayoutSider Events

| 组件 | 事件 | 参数与含义 |
| --- | --- | --- |
| `Layout` / `LayoutContent` / `LayoutSider` | `onScroll` | `UIEventHandler<HTMLElement>`，容器滚动时通知（`LayoutSider` 绑定于内部滚动内容节点） |
| `LayoutSider` | `onCollapsedChange` | `(collapsed: boolean) => void`，请求更新折叠状态时触发 |
| `LayoutSider` | `onCollapse` | `(collapsed: boolean, reason: 'clickTrigger' \| 'responsive') => void`，折叠状态切换请求及触发来源 |
| `LayoutSider` | `onBreakpoint` | `(collapsed: boolean) => void`，初次订阅、断点配置变更或视口跨过断点阈值时通知当前环境是否位于窄屏折叠侧，独立于受控 `collapsed` |

### LayoutSider Slots

| 组件 | 插槽属性 | 参数与含义 |
| --- | --- | --- |
| `Layout` / `LayoutHeader` / `LayoutContent` / `LayoutFooter` / `LayoutSider` | `children` | `ReactNode`，对应布局区域内容 |
| `LayoutSider` | `trigger` | `(collapsed: boolean) => ReactNode`，自定义折叠按钮内部内容；位于原生 `<button>` 内部，请勿嵌套另一个按钮 |

### LayoutSider Methods

`Layout`、`LayoutContent`、`LayoutSider` 通过 `ref`（类型分别为 `LayoutInstance`、`LayoutContentInstance`、`LayoutSiderInstance`）暴露以下滚动控制方法；`LayoutHeader`（`<header>`）与 `LayoutFooter`（`<footer>`）的 `ref` 直接指向对应原生 `HTMLElement`，无专用实例方法。

| 组件 | 方法 | 签名 | 说明 |
| --- | --- | --- | --- |
| `Layout` / `LayoutContent` / `LayoutSider` | `scrollTo` | `((options: ScrollToOptions) => void) & ((x: number, y: number) => void)` | 滚动对应容器到目标位置，同时支持原生 `scrollTo(options)` 与 `scrollTo(x, y)` 两种调用签名 |

## Types

```ts
import {
  Layout,
  LayoutHeader,
  LayoutContent,
  LayoutFooter,
  LayoutSider,
  type LayoutProps,
  type LayoutInstance,
  type LayoutHeaderProps,
  type LayoutHeaderInstance,
  type LayoutContentProps,
  type LayoutContentInstance,
  type LayoutFooterProps,
  type LayoutFooterInstance,
  type LayoutSiderProps,
  type LayoutSiderInstance,
} from '@cedar-design/ui-react'
```

## 可伸缩侧栏的宽度归属

提供 `resizeDirections` 时，`LayoutSider` 统一管理当前宽度：展开时保留最近一次拖拽调整后的宽度，折叠时使用 `collapsedWidth` 并移除伸缩手柄，重新展开时恢复最近的展开宽度。折叠与展开过程保留内容节点和内部输入状态，`collapsedWidth={0}` 时仍可通过内容区之外的恢复按钮展开。当 `width` 属性值真正发生变化（`!Object.is`）时会清除临时拖拽宽度，改用新的数字像素或 CSS 长度；受控 `collapsed` 仍等待父级状态回写。`transform` 模式的内容宽度与平移位移同步采用最近的展开宽度。

运行时自动校验宽度与断点配置：非有限或负数 `width` / `collapsedWidth` 自动回退 `200` / `48`，无效 `breakpoint` 不建立媒体查询订阅，且媒体查询按侧栏自身所属文档窗口（`ownerDocument.defaultView`）测量，兼容内嵌 `iframe` 视口。内置折叠按钮的可访问名称读取 `locale.layout.expandSider` / `locale.layout.collapseSider`，跟随外层 `ConfigProvider` 的 `locale` 配置。公开 `Props` 完整继承对应原生 HTML 属性并包含严格事件签名，`resizeDirections` 复用 `ResizeBoxDirection[]`。

```ts
import type { LayoutProps, LayoutSiderProps } from '@cedar-design/ui-react'

const layout: LayoutProps = {
  onScroll: (event) => event.preventDefault(),
}
const sider: LayoutSiderProps = {
  resizeDirections: ['right'],
  onCollapse: (collapsed, reason) => console.log(collapsed, reason),
}
```

## CSS Variables

侧栏文字、背景和折叠按钮随当前主题变化。名称带 `light` 的变量在亮色和暗色主题中均可覆盖。通过 `--c-layout-sider-light-box-shadow` 定制侧栏阴影，设为 `none` 可关闭阴影；边框由 `bordered` 和 `--c-layout-border-color` 独立控制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-layout-border-color` | `var(--c-sys-color-border-default)` | `border-bottom`, `border-left`, `border-right`, `border-top` |
| `--c-layout-color-focus` | `var(--c-sys-color-action-primary)` | 组件样式 |
| `--c-layout-font-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-layout-sider-background-color-light` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-layout-sider-light-box-shadow` | `0 2px 5px 0 rgba(0, 0, 0, 0.08)` | `box-shadow` |
| `--c-layout-trigger-height` | `var(--c-size-12)` | `height`, `padding-bottom`, `width` |
| `--c-layout-trigger-light-border-color` | `var(--c-sys-color-surface-overlay)` | `border-top` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-layout-border-color: var(--c-sys-color-border-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
