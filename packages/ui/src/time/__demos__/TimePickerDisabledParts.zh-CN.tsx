export default function TimePickerDisabledParts() {
  return (
    <CSpace direction="column" size={12}>
      <p>12 小时显示；禁用回调始终使用 0–23 小时。午夜与下午 1 点禁用，下午 2 点的第 30 分钟禁用。</p>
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
