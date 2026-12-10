export default function TimeRangePickerStep() {
  return (
    <CTimeRangePicker
      defaultValue={["10:00:00", "18:00:00"]}
      step={{ hour: 2, minute: 5, second: 10 }}
    />
  );
}
