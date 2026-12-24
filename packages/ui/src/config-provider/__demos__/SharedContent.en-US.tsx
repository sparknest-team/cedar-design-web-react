export default function SharedContent() {
  return (
    <CConfigProvider
      renderEmpty={({ component }) => <p style={{ margin: 0 }}>No content ({component})</p>}
      loading={<span>◌</span>}
    >
      <CConfigProvider>
        <CSpace direction="column" align="flex-start">
          <CEmpty />
          <CLoading tip="Preparing content" />
        </CSpace>
      </CConfigProvider>
    </CConfigProvider>
  );
}
