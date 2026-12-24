const rows = Array.from({ length: 20 }, (_, index) => ({ id: index, name: `Row ${index + 1}` }));

export default function BoundedScroll() {
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CList
        data={rows}
        maxHeight={180}
        scrollbar={false}
        header="Native scrollbar"
        renderItem={({ item }) => <CListItem key={item.id}>{item.name}</CListItem>}
      />
      <CList
        data={rows}
        maxHeight="12rem"
        scrollbar={{ type: "track" }}
        size="sm"
        split={false}
        header="Custom scrollbar without separators"
        renderItem={({ item }) => <CListItem key={item.id}>{item.name}</CListItem>}
      />
    </CSpace>
  );
}
