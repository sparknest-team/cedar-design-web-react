import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CalendarWeekOptions() {
  const [value, setValue] = useState(() => new Date());
  const [mondayFirst, setMondayFirst] = useState(true);
  const [showWeek, setShowWeek] = useState(false);

  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace wrap>
        <CCheckbox checked={mondayFirst} onValueChange={(checked) => setMondayFirst(checked === true)}>
          周一作为一周开始
        </CCheckbox>
        <CCheckbox checked={showWeek} onValueChange={(checked) => setShowWeek(checked === true)}>
          显示周序号
        </CCheckbox>
      </CSpace>
      <CCalendar
        value={value}
        onValueChange={setValue}
        dayStartOfWeek={mondayFirst ? 1 : 0}
        isWeek={showWeek}
        style={{ marginTop: 12 }}
      />
    </CConfigProvider>
  );
}
