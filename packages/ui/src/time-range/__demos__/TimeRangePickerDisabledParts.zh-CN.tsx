export default function TimeRangePickerDisabledParts() {
  return (
    <CTimeRangePicker
      defaultValue={["09:00:00", "18:00:00"]}
      disabledHours={() => [1, 2, 4, 14]}
      disabledMinutes={() => [1, 2, 3, 4, 14, 15, 16, 20, 50]}
      disabledSeconds={() => [1, 2, 3, 4, 5, 6, 7, 10, 14]}
    />
  );
}
