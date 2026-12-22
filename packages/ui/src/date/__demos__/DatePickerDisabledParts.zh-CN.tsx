function range(start: number, end: number) {
  const result: number[] = [];
  for (let i = start; i < end; i++) {
    result.push(i);
  }
  return result;
}

function isBeforeNow(current: Date) {
  return current.getTime() < Date.now();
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
    <>
      <CDatePicker style={{ margin: "0 24px 24px 0" }} disabledDate={isBeforeNow} />
      <CDatePicker
        style={{ marginRight: 24, marginBottom: 24 }}
        showTime
        disabledDate={isBeforeNow}
        disabledTime={getDisabledTime}
      />
    </>
  );
}
