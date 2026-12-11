export default function DatePickerFooter() {
  return (
    <CSpace direction="column" size={20}>
      <CDatePicker renderExtra={() => "额外页脚"} />
      <CDateRangePicker showTime renderExtra={() => "额外页脚"} />
    </CSpace>
  );
}
