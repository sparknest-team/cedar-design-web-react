export default function DateRangePickerDisabledParts() {
  return <CDateRangePicker disabledDate={(current) => current.getDay() === 0} />;
}
