# 项目工作区

拖动侧栏边缘可调整宽度，底部按钮可收起侧栏。内容区域支持独立滚动。

```tsx
export default function WorkspaceLayout() {
  return (
    <CLayout aria-label="项目工作区" style={{ height: 210 }}>
      <CConfigProvider prefixCls="project">
        <style>{`.project-layout-header { padding: .5em 1em; color: white; background: #25475b; }`}</style>
        <CLayout.Header bordered>项目工作区</CLayout.Header>
      </CConfigProvider>
      <CLayout hasSider>
        <CLayout.Sider collapsible collapsedWidth={0} width={160} placement="left"
          resizeDirections={["right"]} bordered>
          <nav aria-label="项目导航">概览</nav>
        </CLayout.Sider>
        <CLayout.Content scrollable role="region" aria-label="动态">
          {Array.from({ length: 12 }, (_, index) => <p key={index}>更新记录 {index + 1}</p>)}
        </CLayout.Content>
      </CLayout>
      <CLayout.Footer bordered>共 12 条更新</CLayout.Footer>
    </CLayout>
  );
}
```

## 滚动与折叠

| 组件 | 行为 |
| --- | --- |
| Layout | 侧栏向最近的布局容器注册。需要在服务端首次渲染时使用横向布局，可显式传入 `hasSider`。 |
| Layout.Content | 渲染 main 元素。`scrollable` 开启滚动并允许键盘聚焦。Layout 和 Content 的 ref 支持 `scrollTo(options)` 与 `scrollTo(x, y)`。 |
| Layout.Header、Layout.Footer | 分别渲染 header 和 footer 元素，设置 `bordered` 可显示分隔线。 |
| Layout.Sider | 通过 `collapsed` 和 `onCollapsedChange` 控制折叠，或用 `defaultCollapsed` 设置初始状态。`onCollapse` 返回新状态和原因（`clickTrigger` 或 `responsive`）。ref 的滚动方法作用于侧栏内容。 |

RTL 下仍按物理左右侧放置。折叠到零宽时，侧栏内容退出键盘导航，折叠按钮仍可用于展开。使用 `collapseMode="transform"` 可以在折叠时保持内容的展开宽度。

页头使用局部前缀生成的 `project-layout-header` 类。侧栏和内容区继承外层配置，边框和滚动仍使用 Cedar 的标准样式类。
