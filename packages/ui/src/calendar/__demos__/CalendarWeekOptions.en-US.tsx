import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function CalendarWeekOptions() {
  const [value, setValue] = useState(() => new Date());
  const [mondayFirst, setMondayFirst] = useState(true);
  const [showWeek, setShowWeek] = useState(false);

  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace wrap>
        <CCheckbox checked={mondayFirst} onValueChange={(checked) => setMondayFirst(checked === true)}>
          Start weeks on Monday
        </CCheckbox>
        <CCheckbox checked={showWeek} onValueChange={(checked) => setShowWeek(checked === true)}>
          Show week numbers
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
