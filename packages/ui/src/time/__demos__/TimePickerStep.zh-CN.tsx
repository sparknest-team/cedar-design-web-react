export default function TimePickerStep() {
  return (
    <CTimePicker
      defaultValue="10:25:30"
      step={{
        hour: 2,
        minute: 5,
        second: 10,
      }}
    />
  );
}
