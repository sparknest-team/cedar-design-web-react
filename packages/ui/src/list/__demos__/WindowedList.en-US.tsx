const rows = Array.from({ length: 1000 }, (_, index) => ({
  key: index + 1,
  label: "Parcel" + " " + (index + 1),
}));

export default function WindowedList() {
  return (
    <CList
      header="1,000 parcels"
      data={rows}
      virtualListProps={{ height: 180, fixedSize: true, estimatedSize: 36, buffer: 2 }}
      renderItem={({ item, index }) => (
        <CListItem aria-setsize={rows.length} aria-posinset={index + 1} style={{ height: 36 }}>
          {item.label}
        </CListItem>
      )}
    />
  );
}
