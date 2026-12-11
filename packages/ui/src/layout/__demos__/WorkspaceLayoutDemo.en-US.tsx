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
