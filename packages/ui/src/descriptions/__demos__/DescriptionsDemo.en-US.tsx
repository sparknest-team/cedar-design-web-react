const data = [
  { label: "Name", value: "Socrates" },
  { label: "Mobile", value: "123-1234-1234" },
  { label: "Residence", value: "Beijing" },
  { label: "Hometown", value: "Beijing" },
  { label: "Address", value: "Yingdu Building, Zhichun Road, Beijing" },
];

export default function DescriptionsDemo() {
  return (
    <CSpace direction="column" size="lg">
      <CDescriptions data={data} title="User Info" />
      <CDescriptions column={{ xs: 1, md: 3, lg: 4 }} title="User Info">
        {data.map(item => (
          <CDescriptionsItem key={item.label} label={item.label}>
            <CTag>{item.value}</CTag>
          </CDescriptionsItem>
        ))}
      </CDescriptions>
    </CSpace>
  );
}
