export default function SharedContent() {
  return (
    <CConfigProvider
      renderEmpty={({ component }) => <p style={{ margin: 0 }}>暂无内容（{component}）</p>}
      loading={<span>◌</span>}
    >
      <CConfigProvider>
        <CSpace direction="column" align="flex-start">
          <CEmpty />
          <CLoading tip="正在准备内容" />
        </CSpace>
      </CConfigProvider>
    </CConfigProvider>
  );
}
