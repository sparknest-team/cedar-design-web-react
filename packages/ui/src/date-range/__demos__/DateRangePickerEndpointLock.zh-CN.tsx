import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangePickerEndpointLock() {
  const [value, setValue] = useState<CalendarSelection>(["2026-09-10", "2026-09-15"]);
  const [lockStart, setLockStart] = useState(true);
  const [lockEnd, setLockEnd] = useState(false);
  const [confirms, setConfirms] = useState(0);
  const [selections, setSelections] = useState(0);

  return (
    <section style={{ display: "grid", justifyItems: "start", gap: 12 }}>
      <p style={{ margin: 0 }}>
        本地日期：锁定一个端点，修改另一端并确认。两端都锁定时不允许选择；切换锁定不提交草稿。
      </p>
      <CSpace wrap>
        <CCheckbox checked={lockStart} onValueChange={(next) => setLockStart(next === true)}>
          锁定起点
        </CCheckbox>
        <CCheckbox checked={lockEnd} onValueChange={(next) => setLockEnd(next === true)}>
          锁定终点
        </CCheckbox>
      </CSpace>
      <CButton size="sm" variant="outline" onClick={() => setValue(["2026-09-18", "2026-09-22"])}>
        外部改为18~22
      </CButton>
      <CDateRangePicker
        value={value}
        onValueChange={setValue}
        disableConfirm={false}
        disabled={[lockStart, lockEnd]}
        onSelect={() => setSelections((count) => count + 1)}
        onConfirm={() => setConfirms((count) => count + 1)}
      />
      <p role="status" style={{ margin: 0 }}>
        选择次数：{selections}；确认次数：{confirms}
      </p>
      <output>{JSON.stringify(value)}</output>
    </section>
  );
}
