# Project workspace

Drag the sidebar edge to resize it or use the bottom button to collapse it. The content area scrolls independently.

```tsx
export default function WorkspaceLayout() {
  return (
    <CLayout aria-label="Project workspace" style={{ height: 210 }}>
      <CConfigProvider prefixCls="project">
        <style>{`.project-layout-header { padding: .5em 1em; color: white; background: #25475b; }`}</style>
        <CLayout.Header bordered>Project workspace</CLayout.Header>
      </CConfigProvider>
      <CLayout hasSider>
        <CLayout.Sider collapsible collapsedWidth={0} width={160} placement="left"
          resizeDirections={["right"]} bordered>
          <nav aria-label="Project navigation">Overview</nav>
        </CLayout.Sider>
        <CLayout.Content scrollable role="region" aria-label="Activity">
          {Array.from({ length: 12 }, (_, index) => <p key={index}>Update {index + 1}</p>)}
        </CLayout.Content>
      </CLayout>
      <CLayout.Footer bordered>12 updates</CLayout.Footer>
    </CLayout>
  );
}
```

## Scroll and collapse controls

| Component | Behavior |
| --- | --- |
| Layout | Registers sidebars with their nearest layout. Supply `hasSider` for a horizontal layout on the first server render. |
| Layout.Content | Renders a main element. Set `scrollable` to enable keyboard focus and scrolling. Layout and Content refs accept `scrollTo(options)` and `scrollTo(x, y)`. |
| Layout.Header and Layout.Footer | Render header and footer elements. Use `bordered` for a dividing line. |
| Layout.Sider | Use `collapsed` and `onCollapsedChange` for controlled state, or `defaultCollapsed` for local state. `onCollapse` receives the new state and the reason (`clickTrigger` or `responsive`). Its ref scrolls the sidebar contents. |

Left and right placements stay on their physical side in RTL. A sidebar collapsed to zero removes its contents from keyboard navigation. The trigger stays available to reopen it. Use `collapseMode="transform"` to preserve the inner width while collapsing.

The header uses the local `project-layout-header` class. The sidebar and content inherit the outer provider. Border and scrolling utilities keep the standard Cedar classes.
