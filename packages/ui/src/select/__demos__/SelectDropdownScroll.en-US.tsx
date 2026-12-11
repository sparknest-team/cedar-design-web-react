const cities = [
  "Beijing", "Shanghai", "Guangzhou", { value: "Disabled", label: "Disabled", disabled: true },
  "Shenzhen", "Chengdu", "Wuhan",
];

export default function SelectDropdownScroll() {
  return (
    <CSelect
      aria-label="Scrollable city list"
      placeholder="Please select ..."
      style={{ width: 320 }}
      defaultValue="Beijing"
      options={cities}
      onDropdownScroll={event => console.log("scroll", event)}
      onDropdownReachBottom={event => console.log("reach the bottom", event)}
    />
  );
}
