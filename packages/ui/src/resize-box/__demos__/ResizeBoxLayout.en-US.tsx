export default function ResizeBoxLayout() {
  return (
    <div className="resizable-layout-demo">
      <style>{`.resizable-layout-demo .c-layout-header,
.resizable-layout-demo .c-layout-footer,
.resizable-layout-demo .c-layout-sider-children,
.resizable-layout-demo .c-layout-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: var(--c-color-white);
  font-size: 16px;
  font-stretch: condensed;
  text-align: center;
}

.resizable-layout-demo .c-layout-header,
.resizable-layout-demo .c-layout-footer {
  height: 64px;
  background-color: var(--c-color-primary-light-4);
}

.resizable-layout-demo .c-layout-sider {
  width: 206px;
  background-color: var(--c-color-primary-light-3);
  min-width: 150px;
  max-width: 500px;
  height: 200px;
}

.resizable-layout-demo .c-layout-content {
  background-color: var(--c-brand-6);
}`}</style>
      <CLayout>
        <CLayout.Header>Header</CLayout.Header>
        <CLayout>
          <CLayout.Sider resizeDirections={["right"]}>Sider</CLayout.Sider>
          <CLayout.Content>Content</CLayout.Content>
        </CLayout>
        <CLayout.Footer>Footer</CLayout.Footer>
      </CLayout>
    </div>
  );
}
