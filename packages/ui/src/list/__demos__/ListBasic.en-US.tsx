const parcels = [
  { id: "015", location: "Reception" },
  { id: "029", location: "South gate" },
  { id: "036", location: "East gate" },
];

export default function ListBasic() {
  return (
    <CList
      header="Parcels for pickup"
      footer="3 parcels"
      data={parcels}
      renderItem={({ item }) => <CListItem key={item.id}>{item.id} · {item.location}</CListItem>}
    />
  );
}
