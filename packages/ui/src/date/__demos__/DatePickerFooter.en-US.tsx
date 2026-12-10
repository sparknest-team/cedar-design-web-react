export default function DatePickerFooter() {
  return (
    <CSpace direction="column" size={20}>
      <CDatePicker renderExtra={() => "Extra footer"} />
      <CDateRangePicker showTime renderExtra={() => "Extra footer"} />
    </CSpace>
  );
}
