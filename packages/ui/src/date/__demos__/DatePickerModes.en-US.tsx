export default function DatePickerModes() {
  return (
    <CSpace direction="column">
      <CDatePicker type="week" />
      <CDatePicker type="month" />
      <CDatePicker type="year" />
      <CDatePicker type="quarter" />
    </CSpace>
  );
}
