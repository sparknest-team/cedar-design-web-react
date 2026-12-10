export default function TimePickerTwelveHours() {
  return (
    <CSpace wrap align="flex-start" size={16}>
      <CTimePicker use12Hours defaultValue="12:20:20 AM" format="hh:mm:ss A" />
      <CTimePicker use12Hours defaultValue="09:20:20 pm" format="hh:mm:ss a" />
      <CTimePicker use12Hours defaultValue="2:20 AM" format="h:mm A" />
    </CSpace>
  );
}
