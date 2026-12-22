export default function DateRangePickerModes() {
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CDateRangePicker type="week" />
      <CDateRangePicker type="month" />
      <CDateRangePicker type="year" />
      <CDateRangePicker type="quarter" />
    </CSpace>
  );
}
