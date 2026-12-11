import { cleanup, fireEvent, render } from "@testing-library/react";
import { useState } from "react";
import dayjs, {type Dayjs} from "dayjs";
import { afterEach, expect, it, vi } from "vitest";
import { CalendarYear } from "../CalendarYear";
import { useCalendarCells } from "../use-calendar-cells";

afterEach(cleanup);
function Year({panel, allowSelect, onSelect, rtl}: {
  panel?: boolean; allowSelect?: boolean; rtl?: boolean; onSelect: (time: Dayjs) => void;
}) {
  const [page, setPage] = useState(dayjs("2024-12-31"));
  const {root, cellProps} = useCalendarCells({page, mode:"year", panel, allowSelect, onSelect, onPageChange:setPage});
  return <div ref={root} dir={rtl ? "rtl" : "ltr"}><CalendarYear page={page} value={page}
    cellProps={cellProps} panel={panel}/></div>;
}
it("navigates the compact month grid across years while selection is disabled", () => {
  const change = vi.fn();
  const v = render(<Year panel allowSelect={false} onSelect={change}/>);
  expect(v.container.querySelectorAll(".c-calendar-year-row")).toHaveLength(4);
  expect(v.getAllByRole("button")).toHaveLength(12);
  fireEvent.keyDown(v.getByRole("button",{name:"2024-12"}),{key:"ArrowDown"});
  expect(document.activeElement?.getAttribute("aria-label")).toBe("2025-03");
  fireEvent.keyDown(document.activeElement!,{key:"Enter"});
  expect(change).not.toHaveBeenCalled();
});
it("lands on the current day in a full year even when adjacent months duplicate it", () => {
  const change = vi.fn();
  const v = render(<Year rtl onSelect={change}/>);
  expect(v.container.querySelectorAll(".c-calendar-year-row")).toHaveLength(3);
  const start = v.container.querySelector('[tabindex="0"]')!;
  fireEvent.keyDown(start,{key:"ArrowLeft"});
  expect(document.activeElement?.getAttribute("aria-label")).toBe("2025-01-01");
  expect(document.activeElement?.hasAttribute("data-calendar-current")).toBe(true);
  expect(v.container.querySelectorAll('[tabindex="0"]')).toHaveLength(1);
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(document.activeElement!,{key:" "});
  expect(change.mock.calls[0]?.[0].format("YYYY-MM-DD")).toBe("2025-01-01");
});
