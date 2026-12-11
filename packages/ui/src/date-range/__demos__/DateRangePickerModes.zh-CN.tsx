export default function DateRangePickerModes() {
  return (
    <CSpace direction="column">
      <CDateRangePicker type="week" />
      <CDateRangePicker type="month" />
      <CDateRangePicker type="year" />
      <CDateRangePicker type="quarter" />
    </CSpace>
  );
}
