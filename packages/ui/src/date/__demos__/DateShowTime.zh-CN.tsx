import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateShowTime() {
  const [minute, setMinute] = useState<CalendarSelection>();
  const [second, setSecond] = useState<CalendarSelection>();

  return (
    <CSpace direction="column" size="lg">
      <span>分钟精度：显式设置显示格式和模型格式</span>
      <CDate
        aria-label="分钟精度日期时间"
        value={minute}
        onValueChange={setMinute}
        showTime
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        clearable
      />
      <span>已提交值：{typeof minute === "string" && minute ? minute : "未选择"}</span>
      <span>秒精度：Cedar 的日期时间默认格式</span>
      <CDate
        aria-label="秒精度日期时间"
        value={second}
        onValueChange={setSecond}
        showTime
        clearable
      />
      <span>已提交值：{typeof second === "string" && second ? second : "未选择"}</span>
    </CSpace>
  );
}
