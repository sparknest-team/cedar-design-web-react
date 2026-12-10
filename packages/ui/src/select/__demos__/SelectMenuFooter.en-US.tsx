const cities = [
  "Beijing", "Shanghai", "Guangzhou", { value: "Disabled", label: "Disabled", disabled: true },
  "Shenzhen", "Wuhan",
];

const footer = <div style={{ padding: "6px 0", textAlign: "center" }}><CButton>Click Me</CButton></div>;

export default function SelectMenuFooter() {
  return (
    <CSpace>
      <CSelect
        aria-label="City selection"
        placeholder="Please select ..."
        style={{ width: 360 }}
        defaultValue="Beijing"
        filterable
        options={cities}
        footer={footer}
      />
      <CSelect
        aria-label="City selection with a persistent footer"
        placeholder="Please select ..."
        style={{ width: 360 }}
        defaultValue="Beijing"
        filterable
        showFooterOnEmpty
        options={cities}
        footer={footer}
      />
    </CSpace>
  );
}
