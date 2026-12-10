import { cedarEnUS } from "@cedar-design/ui-react/locale";

const monthFormat = new Intl.DateTimeFormat("en-US", {year: "numeric", month: "short"});

export default function CalendarCustomHeader() {
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CCalendar aria-label="Dispatch schedule" panel panelWidth={320} style={{maxWidth: "100%"}}
        defaultValue={new Date(2024, 1, 29)} modes={["month"]}
        renderHeader={({year, month}) =>
          <span aria-live="polite">Dispatch · {monthFormat.format(new Date(year, month - 1, 1))}</span>} />
    </CConfigProvider>
  );
}
