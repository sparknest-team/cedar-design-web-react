const cities = [
  "Beijing", "Shanghai", "Guangzhou",
  { value: "Disabled", label: "Disabled", disabled: true },
  "Shenzhen", "Chengdu", "Wuhan",
];

export default function SelectCreateOption() {
  return (
    <CSpace direction="column" size="lg">
      <CSelect aria-label="选择城市" style={{ width: 320 }} placeholder="Please select ..." options={cities} creatable />
      <CSelect aria-label="选择多个城市" style={{ width: 320 }} placeholder="Please select ..." options={cities} multiple creatable />
    </CSpace>
  );
}
