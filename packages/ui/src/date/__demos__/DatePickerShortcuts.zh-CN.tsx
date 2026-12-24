function addOffset({ hours = 0, days = 0, months = 0 }: { hours?: number; days?: number; months?: number }) {
  const next = new Date();
  if (months) next.setMonth(next.getMonth() + months);
  if (days) next.setDate(next.getDate() + days);
  if (hours) next.setHours(next.getHours() + hours);
  return next;
}

const shortcuts = [
  { label: "2 小时后", value: () => addOffset({ hours: 2 }) },
  { label: "一周后", value: () => addOffset({ days: 7 }) },
  { label: "一个月后", value: () => addOffset({ months: 1 }) },
];

export default function DatePickerShortcuts() {
  return <CDatePicker style={{ margin: "0 24px 24px 0" }} showTime shortcuts={shortcuts} />;
}
