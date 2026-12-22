export default function DatePickerModes() {
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CDatePicker type="week" />
      <CDatePicker type="month" />
      <CDatePicker type="year" />
      <CDatePicker type="quarter" />
    </CSpace>
  );
}
