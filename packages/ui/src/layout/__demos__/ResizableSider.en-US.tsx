const resizableLayoutCss = `
.demo-layout-resize-header {
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--c-color-primary-light-3);
  color: var(--c-color-text-1);
}
.demo-layout-resize-content {
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--c-color-primary-light-4);
  color: var(--c-color-text-1);
}
.demo-layout-resize-sider {
  min-height: 100px;
  background-color: var(--c-color-primary);
}
.demo-layout-resize-sider .c-layout-sider-children {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  color: var(--c-color-text-1);
}
.demo-layout-resize-footer {
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--c-color-primary);
  color: var(--c-color-text-1);
}
`;

export default function ResizableSider() {
  return (
    <CLayout aria-label="Resizable sidebar layout">
      <style>{resizableLayoutCss}</style>
      <CLayoutHeader className="demo-layout-resize-header">Header</CLayoutHeader>
      <CLayout hasSider>
        <CLayoutSider className="demo-layout-resize-sider" resizeDirections={["right"]}>
          Sider
        </CLayoutSider>
        <CLayoutContent className="demo-layout-resize-content">Content</CLayoutContent>
      </CLayout>
      <CLayoutFooter className="demo-layout-resize-footer">Footer</CLayoutFooter>
    </CLayout>
  );
}
