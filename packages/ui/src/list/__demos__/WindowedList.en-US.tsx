const list = Array.from({ length: 10000 }, (_, index) => {
  const prefix = `0000${index}`.slice(-5);
  return {
    key: index,
    title: "Beijing Bytedance Technology Co., Ltd.",
    description: `(${prefix}) Beijing ByteDance Technology Co., Ltd. is an enterprise located in China.`,
  };
});

export default function WindowedList() {
  return (
    <div>
      <h3 style={{ color: "var(--c-sys-color-content-secondary)" }}>10000 items</h3>
      <CList
        style={{ width: 600, maxWidth: "100%" }}
        virtualListProps={{ height: 560, itemKey: "key" }}
        data={list}
        renderItem={({ item }) => (
          <CListItem key={item.key} prefix={<CAvatar shape="square">A</CAvatar>}>
            <div>{item.title}</div>
            <div style={{ marginTop: 4, color: "var(--c-sys-color-content-secondary)" }}>{item.description}</div>
          </CListItem>
        )}
      />
    </div>
  );
}
