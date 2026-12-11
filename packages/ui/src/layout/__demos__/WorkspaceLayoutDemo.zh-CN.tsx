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
