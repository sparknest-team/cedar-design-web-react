import { useState } from "react";
import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ConfigProvider } from "../../config-provider";
import { cedarEnUS, cedarZhCN } from "../../locale";
import { Date, DatePicker, type DateProps } from "../index";

afterEach(cleanup);

it("isolates sibling calendar week starts and preserves the month model across a locale switch", () => {
  function Calendars({secondStart, useEnglish}: {secondStart: 1 | 2; useEnglish?: boolean}) {
    const [month, setMonth] = useState<DateProps["value"]>("2025 January 15");
    return <ConfigProvider locale={cedarZhCN}>
      <section aria-label="从星期日开始的周">
        <Date type="week" editMode="direct" value="2021-01-03" datePickerProps={{dayStartOfWeek: 0}} />
        <DatePicker type="week" value="2021-01-03" pickerValue="2021-01-01" dayStartOfWeek={0} />
      </section>
      <section aria-label="独立设置周起始日">
        <Date type="week" editMode="direct" value="2021-01-03" datePickerProps={{dayStartOfWeek: secondStart}} />
        <DatePicker type="week" value="2021-01-03" pickerValue="2021-01-01" dayStartOfWeek={secondStart} />
      </section>
      <ConfigProvider locale={useEnglish ? cedarEnUS : cedarZhCN}>
        <Date aria-label="日期模型与本地月份" editMode="direct" inputEditable value={month} onChange={(val) => setMonth(val)}
          format="YYYY MMMM DD" valueFormat="YYYY MMMM DD" />
      </ConfigProvider>
      <output>{String(month ?? "")}</output>
    </ConfigProvider>;
  }
  const view = render(<Calendars secondStart={1} />);
  const first = view.getByRole("region", { name: "从星期日开始的周" });
  const second = view.getByRole("region", { name: "独立设置周起始日" });
  const weekdays = (panel: HTMLElement) => Array.from(
    panel.querySelectorAll(".c-picker-week-list-item"), day => day.textContent,
  );
  const firstDays = weekdays(first);
  const secondDays = weekdays(second);
  const firstInput = within(first).getByRole<HTMLInputElement>("combobox");
  expect(firstDays).toHaveLength(7);
  expect(secondDays).toEqual([...firstDays.slice(1), firstDays[0]]);
  expect(firstInput.value).toBe("2021-1周");
  expect(within(second).getByRole<HTMLInputElement>("combobox").value).toBe("2020-53周");
  view.rerender(<Calendars secondStart={2} />);
  expect(weekdays(first)).toEqual(firstDays);
  expect(weekdays(second)).toEqual([...firstDays.slice(2), ...firstDays.slice(0, 2)]);
  expect(firstInput.value).toBe("2021-1周");

  const month = view.getByRole("combobox", { name: "日期模型与本地月份" }) as HTMLInputElement;
  const model = view.getByRole("status");
  expect(month.value).toBe("2025 一月 15");
  view.rerender(<Calendars secondStart={2} useEnglish />);
  expect(month.value).toBe("2025 January 15");
  expect(model.textContent).toBe("2025 January 15");
  fireEvent.change(month, { target: { value: "2025 February 19" } });
  fireEvent.keyDown(month, { key: "Enter" });
  expect(model.textContent).toBe("2025 February 19");
  view.rerender(<Calendars secondStart={2} />);
  expect(month.value).toBe("2025 二月 19");
  expect(model.textContent).toBe("2025 February 19");
});
