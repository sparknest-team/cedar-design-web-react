const list = Array.from({ length: 10000 }, (_, index) => {
  const prefix = `0000${index}`.slice(-5);
  return {
    key: index,
    title: "北京字节跳动科技有限公司",
    description: `(${prefix}) 北京字节跳动科技有限公司是一家位于中国的科技企业。`,
  };
});

export default function WindowedList() {
  return (
    <div>
      <h3 style={{ color: "var(--c-sys-color-content-secondary)" }}>10000 条数据</h3>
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
