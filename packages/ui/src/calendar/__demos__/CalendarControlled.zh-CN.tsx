import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const demoCopy = {
  hint: "可点击日期或切换月份",
  selected: "选择了",
  panel: "面板切换到",
  external: "外部设置为",
};

const format = (date: Date) => date.toLocaleDateString("zh-CN");
const formatMonth = (date: Date) =>
  date.toLocaleDateString("zh-CN", { year: "numeric", month: "long" });

export default function CalendarControlled() {
  const [value, setValue] = useState(() => new Date());
  const [action, setAction] = useState<"selected" | "panel" | "external">();
  const [actionDate, setActionDate] = useState(() => new Date());

  function record(kind: "selected" | "panel" | "external", date: Date) {
    setAction(kind);
    setActionDate(date);
  }

  function selectToday() {
    const today = new Date();
    setValue(today);
    record("external", today);
  }

  function selectTomorrow() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setValue(tomorrow);
    record("external", tomorrow);
  }

  const lastAction = action
    ? `${demoCopy[action]} ${action === "panel" ? formatMonth(actionDate) : format(actionDate)}`
    : demoCopy.hint;

  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace wrap>
        <CButton onClick={selectToday}>选择今天</CButton>
        <CButton onClick={selectTomorrow}>选择明天</CButton>
      </CSpace>
      <CCalendar
        value={value}
        style={{ margin: "12px 0" }}
        onChange={(date) => {
          setValue(date);
          record("selected", date);
        }}
        onPanelChange={(date) => record("panel", date)}
      />
      <CAlert status="info">{lastAction}</CAlert>
    </CConfigProvider>
  );
}
