const basicLayoutCss = `
.demo-layout-basic-header {
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--c-color-primary-light-3);
  color: var(--c-sys-color-content-primary);
}
.demo-layout-basic-content {
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--c-color-primary-light-4);
  color: var(--c-sys-color-content-primary);
}
.demo-layout-basic-sider {
  min-height: 100px;
  background-color: var(--c-sys-color-action-primary);
}
.demo-layout-basic-sider .c-layout-sider-children {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  color: var(--c-sys-color-content-primary);
}
.demo-layout-basic-footer {
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--c-sys-color-action-primary);
  color: var(--c-sys-color-content-primary);
}
`;

export default function BasicLayout() {
  return (
    <div aria-label="Basic page layout examples">
      <style>{basicLayoutCss}</style>
      <CLayout style={{ height: 300 }}>
        <CLayoutHeader className="demo-layout-basic-header">Header</CLayoutHeader>
        <CLayoutContent className="demo-layout-basic-content">Content</CLayoutContent>
        <CLayoutFooter className="demo-layout-basic-footer">Footer</CLayoutFooter>
      </CLayout>
      <br />
      <CLayout style={{ height: 300 }}>
        <CLayoutHeader className="demo-layout-basic-header">Header</CLayoutHeader>
        <CLayout hasSider>
          <CLayoutSider className="demo-layout-basic-sider">Sider</CLayoutSider>
          <CLayoutContent className="demo-layout-basic-content">Content</CLayoutContent>
        </CLayout>
        <CLayoutFooter className="demo-layout-basic-footer">Footer</CLayoutFooter>
      </CLayout>
      <br />
      <CLayout style={{ height: 300 }}>
        <CLayoutHeader className="demo-layout-basic-header">Header</CLayoutHeader>
        <CLayout hasSider>
          <CLayoutContent className="demo-layout-basic-content">Content</CLayoutContent>
          <CLayoutSider className="demo-layout-basic-sider">Sider</CLayoutSider>
        </CLayout>
        <CLayoutFooter className="demo-layout-basic-footer">Footer</CLayoutFooter>
      </CLayout>
      <br />
      <CLayout style={{ height: 300 }}>
        <CLayoutHeader className="demo-layout-basic-header">Header</CLayoutHeader>
        <CLayout hasSider>
          <CLayoutSider className="demo-layout-basic-sider" width={64}>
            Sider
          </CLayoutSider>
          <CLayoutSider className="demo-layout-basic-sider" width={206} style={{ marginLeft: 1 }}>
            Sider
          </CLayoutSider>
          <CLayoutContent className="demo-layout-basic-content">Content</CLayoutContent>
        </CLayout>
        <CLayoutFooter className="demo-layout-basic-footer">Footer</CLayoutFooter>
      </CLayout>
    </div>
  );
}
