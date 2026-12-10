import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { AgendaView } from "../AgendaView";
import { schedulerDate } from "../core";
import { schedulerMessages } from "../locale";

afterEach(cleanup);
const days = ["2026-06-01", "2026-06-03", "2026-06-04"].map(day => schedulerDate(day));
const events = [
  { id: "shift", title: "Shift", start: "2026-06-01", end: "2026-06-04", allDay: true, resourceIds: ["r", "external"] },
  { id: "hidden", title: "Hidden", start: "2026-06-02", end: "2026-06-03" },
  { id: "draft", title: "Draft" },
];
const props = { days, events, resources: [{ id: "r", label: "Room" }], messages: schedulerMessages["en-US"], locale: "en-US" };

it("groups only visible overlapping dates, retaining original selection and unknown resource IDs", () => {
  const select = vi.fn();
  const view = render(<AgendaView {...props} selectionMode selectedKeys={["shift"]} onSelect={select} />);
  expect(view.getAllByRole("heading").map(node => node.textContent)).toEqual(["Mon, Jun 1", "Wed, Jun 3"]);
  const buttons = view.getAllByRole("button", { name: "All day Shift · Room, external", pressed: true });
  expect(buttons).toHaveLength(2);
  fireEvent.click(buttons[1]);
  expect(select.mock.lastCall?.[0]).toBe(events[0]);
});

it("updates localized empty content and preserves disabled behavior with custom event rendering", () => {
  const select = vi.fn();
  const view = render(<AgendaView {...props} days={[]} messages={schedulerMessages["zh-CN"]} onSelect={select} />);
  expect(view.getByText("暂无日程")).toBeTruthy();
  view.rerender(<AgendaView {...props} events={[]} onSelect={select} renderEmpty={() => "No shifts"} />);
  expect(view.getByText("No shifts")).toBeTruthy();
  view.rerender(<AgendaView {...props} disabled onSelect={select} renderEvent={event => <strong>{event.title}</strong>} />);
  const button = view.getAllByRole("button")[0];
  expect(within(button).getByText("Shift")).toBeTruthy();
  fireEvent.click(button);
  expect(select).not.toHaveBeenCalled();
});
