const cities = [
  "Beijing", "Shanghai", "Guangzhou",
  { value: "Disabled", label: "Disabled", disabled: true },
  "Shenzhen", "Chengdu", "Wuhan",
];

export default function SelectCreateOption() {
  return (
    <CSpace direction="column" size="lg">
      <CSelect aria-label="Select a city" style={{ width: 320 }} placeholder="Please select ..." options={cities} creatable />
      <CSelect aria-label="Select cities" style={{ width: 320 }} placeholder="Please select ..." options={cities} multiple creatable />
    </CSpace>
  );
}
