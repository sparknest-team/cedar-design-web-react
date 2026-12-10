import { cedarZhCN } from "@cedar-design/ui-react/locale";

const monthFormat = new Intl.DateTimeFormat("zh-CN", {year: "numeric", month: "short"});

export default function CalendarCustomHeader() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCalendar aria-label="发运日程" panel panelWidth={320} style={{maxWidth: "100%"}}
        defaultValue={new Date(2024, 1, 29)} modes={["month"]}
        renderHeader={({year, month}) =>
          <span aria-live="polite">发运 · {monthFormat.format(new Date(year, month - 1, 1))}</span>} />
    </CConfigProvider>
  );
}
