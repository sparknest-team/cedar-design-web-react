const rows = Array.from({ length: 20 }, (_, index) => ({ id: index, name: `记录 ${index + 1}` }));

export default function BoundedScroll() {
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CList
        data={rows}
        maxHeight={180}
        scrollbar={false}
        header="原生滚动条"
        renderItem={({ item }) => <CListItem key={item.id}>{item.name}</CListItem>}
      />
      <CList
        data={rows}
        maxHeight="12rem"
        scrollbar={{ type: "track" }}
        size="sm"
        split={false}
        header="自定义滚动条，无分隔线"
        renderItem={({ item }) => <CListItem key={item.id}>{item.name}</CListItem>}
      />
    </CSpace>
  );
}
