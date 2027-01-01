import { act, cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { afterEach, it, expect, vi } from "vitest";
import { Scheduler } from "../Scheduler";
import type { SchedulerProps, SchedulerRequestResources } from "../props";
import type { SchedulerResource } from "../core";
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
const shift = { id: "s", title: "Dispatch", start: "2026-06-09T09:00", end: "2026-06-09T10:00", resourceIds: ["north"] };
const base = { defaultDate: "2026-06-09", defaultMode: "agenda", value: [shift] } as const;
function observeResourceError(behavior: "return" | "throw" | "reject") {
  const cause = new Error("Resource error callback failed");
  const reportError = vi.fn();
  vi.stubGlobal("reportError", reportError);
  const callback = vi.fn(() => {
    if (behavior === "throw") throw cause;
    if (behavior === "reject") return Promise.reject(cause);
  });
  return { callback, expectedReports: behavior === "return" ? [] : [[cause]], reportError };
}

it.each(["return", "throw", "reject"] as const)("retries missing IDs and limits resolved results when the callback can %s", async behavior => {
  const resolve = vi.fn<NonNullable<SchedulerProps["resolveResources"]>>().mockRejectedValueOnce(Error("offline"))
    .mockResolvedValue([{ id: "north", label: "North yard" }, { id: "extra", label: "Not requested" }]);
  const {callback,reportError,expectedReports} = observeResourceError(behavior);
  const view = render(<Scheduler {...base} resolveResources={resolve} onResourceError={callback} />);
  await view.findByRole("alert");
  expect(callback).toHaveBeenCalledExactlyOnceWith(expect.any(Error),{ type: "resolve", ids: ["north"] });
  expect(reportError.mock.calls).toEqual(expectedReports);
  fireEvent.click(view.getByRole("button", { name: /重试/ }));
  await view.findByRole("button", { name: /Dispatch.*North yard/ });
  expect(view.queryByRole("option", { name: "Not requested" })).toBeNull();
  view.rerender(<Scheduler {...base} mode="resource-timeline" resolveResources={resolve} />);
  expect(view.container.querySelector(".c-scheduler__timeline-row")).toBeNull();
  expect(resolve).toHaveBeenCalledTimes(2);
});
it("aborts the old resolver and refuses its delayed result after the resolver changes", async () => {
  let complete!: (items: SchedulerResource[]) => void;
  const old = vi.fn<NonNullable<SchedulerProps["resolveResources"]>>(() => new Promise(done => { complete = done; }));
  const view = render(<Scheduler {...base} resolveResources={old} />);
  const current = vi.fn<NonNullable<SchedulerProps["resolveResources"]>>(() => [{ id: "north", label: "Current" }]);
  view.rerender(<Scheduler {...base} resolveResources={current} />);
  expect(old.mock.calls[0][1].signal.aborted).toBe(true);
  await view.findByRole("button", { name: /Current/ });
  await act(async () => { complete([{ id: "north", label: "Stale" }]); });
  expect(view.queryByText(/Stale/)).toBeNull();
});

it("delivers in-flight resource failures to the current callback", async () => {
  let rejectResolve!: (cause: unknown) => void;
  let rejectSearch!: (cause: unknown) => void;
  const resolveResources: NonNullable<SchedulerProps["resolveResources"]> = () => new Promise((_, reject) => { rejectResolve = reject; });
  const requestResources: SchedulerRequestResources = () => new Promise((_, reject) => { rejectSearch = reject; });
  const previous = vi.fn(), current = vi.fn();
  const draw = (onResourceError: typeof current) => <Scheduler {...base} {...{resolveResources,requestResources,onResourceError}} />;
  const view = render(draw(previous));
  fireEvent.click(view.getByRole("combobox", {name:"资源"}));
  view.rerender(draw(current));
  const resolveError = new Error("Directory offline");
  const searchError = new Error("Search offline");
  await act(async()=>{
    rejectResolve(resolveError);
    rejectSearch(searchError);
  });
  expect(previous).not.toHaveBeenCalled();
  expect(current.mock.calls).toEqual([
    [resolveError,{type:"resolve",ids:["north"]}],
    [searchError,{type:"search",query:"",cursor:undefined}],
  ]);
});
it.each(["return", "throw", "reject"] as const)("retries a failed cursor and preserves selection when the callback can %s", async behavior => {
  const request = vi.fn<SchedulerRequestResources>()
    .mockResolvedValueOnce({ items: [{ id: "a", label: "Alpha", dimensionId: "room" }], nextCursor: "second" })
    .mockRejectedValueOnce(Error("retry"))
    .mockResolvedValueOnce({ items: [{ id: "b", label: "Beta", dimensionId: "room" }], nextCursor: "second" })
    .mockResolvedValue({ items: [] });
  const {callback,reportError,expectedReports} = observeResourceError(behavior);
  const view = render(<Scheduler {...base} resourceDimensions={[{ id: "room", label: "Location" }]}
    requestResources={request} onResourceError={callback} />);
  const input = view.getByRole("combobox", { name: "Location" });
  fireEvent.click(input);
  await view.findByRole("option", { name: "Alpha" });
  fireEvent.click(view.getByRole("button", { name: /更多/ }));
  fireEvent.click(await view.findByRole("button", { name: /重试/ }));
  const beta = await view.findByRole("option", { name: "Beta" });
  expect(callback).toHaveBeenCalledExactlyOnceWith(expect.any(Error),{ type: "search", query: "", cursor: "second", dimensionId: "room" });
  expect(reportError.mock.calls).toEqual(expectedReports);
  expect(view.queryByRole("button", { name: /更多/ })).toBeNull();
  fireEvent.click(beta);
  fireEvent.change(input, { target: { value: "absent" } });
  await waitFor(() => expect(request.mock.lastCall?.[0].query).toBe("absent"));
  await waitFor(() => expect(view.queryByRole("option", { name: "Alpha" })).toBeNull());
  expect(view.getByRole("option", { name: "Beta" })).toBeTruthy();
});
it("aborts superseded searches and ignores a delayed page after the editor closes", async () => {
  const replies: ((page: { items: SchedulerResource[] }) => void)[] = [];
  const request = vi.fn<SchedulerRequestResources>(() => new Promise(done => replies.push(done)));
  const view = render(<Scheduler {...base} requestResources={request} showSidebar={false} />);
  fireEvent.click(view.getByRole("button", { name: /Dispatch/ }));
  const input = view.getByRole("combobox", { name: "资源" });
  fireEvent.click(input);
  fireEvent.change(input, { target: { value: "new" } });
  await waitFor(() => expect(request.mock.calls.length).toBe(2));
  expect(request.mock.calls[0][0].signal.aborted).toBe(true);
  await act(async () => { replies[0]({ items: [{ id: "old", label: "Stale option" }] }); });
  expect(view.queryByRole("option", { name: "Stale option" })).toBeNull();
  fireEvent.click(view.getAllByRole("button", { name: "取消" }).at(-1)!);
  expect(request.mock.calls[1][0].signal.aborted).toBe(true);
  await act(async () => { replies[1]({ items: [{ id: "north", label: "Late" }] }); });
  expect(view.getByRole("button", { name: /Dispatch.*north/ })).toBeTruthy();
});
