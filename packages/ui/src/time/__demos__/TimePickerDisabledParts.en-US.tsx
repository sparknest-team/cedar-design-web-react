export default function TimePickerDisabledParts() {
  return (
    <CSpace direction="column" size={12}>
      <p>12-hour display; disabled callbacks always receive 0–23 clock hours. Midnight and 1 PM are disabled, and minute 30 is disabled at 2 PM.</p>
      <CTimePicker
        defaultValue="02:20:00 pm"
        format="hh:mm:ss a"
        use12Hours
        disabledHours={() => [0, 13]}
        disabledMinutes={(hour) => (hour === 14 ? [30] : [])}
        disabledSeconds={(hour, minute) => (hour === 14 && minute === 20 ? [15, 30, 45] : [])}
      />
    </CSpace>
  );
}
