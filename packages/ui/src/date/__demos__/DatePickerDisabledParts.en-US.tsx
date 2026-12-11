function range(start: number, end: number) {
  const result: number[] = [];
  for (let i = start; i < end; i++) {
    result.push(i);
  }
  return result;
}

function isBeforeToday(current: Date) {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  return current.getTime() < startOfToday.getTime();
}

function getDisabledTime() {
  return {
    disabledHours: () => range(6, 24),
    disabledMinutes: () => range(30, 60),
    disabledSeconds: () => range(30, 60),
  };
}

export default function DatePickerDisabledParts() {
  return (
    <CSpace wrap align="flex-start" size={24}>
      <CDatePicker disabledDate={isBeforeToday} />
      <CDatePicker
        showTime
        disabledDate={isBeforeToday}
        disabledTime={getDisabledTime}
      />
    </CSpace>
  );
}
