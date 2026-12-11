export default function TimeRangePickerTwelveHours() {
  return (
    <CTimeRangePicker
      use12Hours
      format="hh:mm:ss A"
      defaultValue={["09:00:00 AM", "06:00:00 PM"]}
    />
  );
}
