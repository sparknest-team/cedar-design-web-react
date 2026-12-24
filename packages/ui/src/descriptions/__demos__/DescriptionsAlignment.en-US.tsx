const data = [
  { label: "Name", value: "Socrates" },
  { label: "Mobile", value: "123-1234-1234" },
  { label: "Residence", value: "Beijing" },
  { label: "Hometown", value: "Beijing" },
  { label: "Address", value: "Yingdu Building, Zhichun Road, Beijing" },
];

export default function DescriptionsAlignment() {
  return (
    <CSpace direction="column" size="lg">
      <CDescriptions data={data} align="right" title="User Info" />
      <CDescriptions align={{ label: "right" }} data={data} title="User Info" />
      <CDescriptions data={data} layout="inline-vertical" title="User Info" />
    </CSpace>
  );
}
