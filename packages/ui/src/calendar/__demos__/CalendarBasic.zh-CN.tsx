import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const format = (value: Date) =>
  value.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

export default function CalendarBasic() {
  const [value, setValue] = useState(() => new Date());

  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCalendar value={value} onValueChange={setValue} />
      <p style={{ margin: "12px 0 0", color: "var(--c-sys-color-content-secondary)" }}>
        当前选择：{format(value)}
      </p>
    </CConfigProvider>
  );
}
