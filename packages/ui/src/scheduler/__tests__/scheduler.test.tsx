import { act, cleanup, fireEvent, render, waitFor, within } from "@testing-library/react";
import { schedulerProps } from "../props";
import type { SchedulerInstance, SchedulerProps, SchedulerEditorSlotProps } from "../props";
import { Activity, createRef, StrictMode, useState } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { Scheduler } from "../Scheduler";
import { diffSchedulerEvents, expandSchedulerRecurrences, getSchedulerRange, schedulerDateKey,
  setSchedulerRecurrenceException, type SchedulerChangeContext, type SchedulerEvent, type SchedulerRecurringEvent,
  type SchedulerRecurrenceException } from "../core";

afterEach(cleanup);
const event = { id: "a", title: "Pickup", start: "2026-06-09T08:00:00", end: "2026-06-09T09:00:00", resourceIds: ["dock"] };
const resources = [{ id: "dock", label: "Dock" }];
async function chooseToolbarOption(control: HTMLElement, label: string) {
  fireEvent.click(control);
  const option = await within(document.body).findByRole("option", {name: label});
  fireEvent.click(option);
}
it("preserves the date and event across week, month and agenda; reports each distinct range once", async () => {
  const range = vi.fn(), click = vi.fn(), request = vi.fn();
  const view = render(<StrictMode><Scheduler editable={false} defaultDate="2026-06-09" value={[event]} resources={resources}
    onRangeChange={range} onEventClick={click} onEditorRequest={request} /></StrictMode>);
  const mode = view.getByRole("combobox");
  expect(range).toHaveBeenCalledTimes(1);
  await chooseToolbarOption(mode, "议程");
  expect(range).toHaveBeenCalledTimes(1);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  expect(click.mock.lastCall?.[0]).toEqual(event);
  expect(click.mock.lastCall?.[0]).not.toBe(request.mock.lastCall?.[0].event);
  await chooseToolbarOption(mode, "月");
  expect(range).toHaveBeenCalledTimes(2);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  expect(request.mock.lastCall?.[0]).toMatchObject({ action: "edit", event });
  await chooseToolbarOption(mode, "日");
  expect(schedulerDateKey(range.mock.lastCall?.[0].start)).toBe("2026-06-09");
});

it("keeps controlled date and mode until the parent accepts navigation", async () => {
  const date = vi.fn(), mode = vi.fn(), range = vi.fn();
  const view = render(<Scheduler date="2026-01-31" mode="month" onDateChange={date} onModeChange={mode} onRangeChange={range} />);
  fireEvent.click(view.getByRole("button", { name: "下一页" }));
  expect(schedulerDateKey(date.mock.lastCall?.[0])).toBe("2026-02-28");
  await chooseToolbarOption(view.getByRole("combobox"), "周");
  expect(mode).toHaveBeenCalledWith("week");
  expect(view.container.querySelector(".c-scheduler__month")).toBeTruthy();
  expect(range).toHaveBeenCalledTimes(1);
});

it("projects resource lanes and keeps midnight for hourly timeline requests", async () => {
  const request = vi.fn(), cell = vi.fn();
  const view = render(<Scheduler editable={false} defaultMode="resource-timeline" defaultDate="2026-06-09" resources={resources}
    value={[event]} onEditorRequest={request} onCellClick={cell} />);
  expect(view.container.querySelectorAll("[data-scheduler-resource]")).toHaveLength(7);
  await chooseToolbarOption(view.getByRole("combobox", { name: "时间线刻度" }), "小时 · 单日");
  const cells = view.container.querySelectorAll("[data-scheduler-resource]");
  expect(cells).toHaveLength(24);
  fireEvent.click(cells[0]);
  const at = new Date(2026, 5, 9);
  expect(cell).toHaveBeenCalledWith({ date: at, resourceId: "dock" });
  expect(request.mock.lastCall?.[0].event).toMatchObject({ start: at.toISOString(), resourceIds: ["dock"], allDay: false });
  fireEvent.click(view.getByRole("button", { name: "Pickup" }));
  expect(request.mock.lastCall?.[0].event).toEqual(event);
});

it("validates and saves an internal draft then removes it from uncontrolled agenda", () => {
  const change = vi.fn();
  const view = render(<Scheduler defaultMode="agenda" defaultDate="2026-06-09" onChange={change} />);
  fireEvent.click(view.getByRole("button", { name: "新建日程" }));
  fireEvent.change(view.getByLabelText("结束（不含）"), { target: { value: "2026-06-08T08:00" } });
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  expect(view.getByRole("alert")).toBeTruthy();
  fireEvent.change(view.getByLabelText("结束（不含）"), { target: { value: "2026-06-09T09:00" } });
  fireEvent.change(view.getByLabelText("标题"), { target: { value: "Delivery" } });
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  expect(change.mock.lastCall?.[1].type).toBe("create");
  fireEvent.click(view.getByRole("button", { name: /Delivery/ }));
  fireEvent.click(view.getByRole("button", { name: "删除日程" }));
  expect(change.mock.lastCall?.[1].type).toBe("remove");
  expect(view.queryByRole("button", { name: /Delivery/ })).toBeNull();
});

it("moves focus in physical directions across visible Scheduler targets and honors a caller's key handling", () => {
  const view = render(<Scheduler defaultMode="week" defaultDate="2026-06-09" defaultValue={[event,
    { ...event, id: "later", title: "Later", start: "2026-06-09T10:00", end: "2026-06-09T11:00" }]}
    onKeyDown={key => { if (key.shiftKey) key.preventDefault(); }} />);
  const pickup = view.getByRole("button", { name: /Pickup/ });
  const later = view.getByRole("button", { name: /Later/ });
  const [daySlot, blockedSlot] = view.container.querySelectorAll<HTMLButtonElement>(".c-scheduler__time-cell");
  blockedSlot.setAttribute("aria-disabled", "true");
  vi.spyOn(pickup, "getBoundingClientRect").mockReturnValue(new DOMRect(10, 10, 40, 20));
  vi.spyOn(later, "getBoundingClientRect").mockReturnValue(new DOMRect(10, 70, 40, 20));
  vi.spyOn(daySlot, "getBoundingClientRect").mockReturnValue(new DOMRect(100, 10, 40, 20));
  vi.spyOn(blockedSlot, "getBoundingClientRect").mockReturnValue(new DOMRect(60, 10, 40, 20));

  pickup.focus();
  fireEvent.keyDown(pickup, { key: "ArrowDown", shiftKey: true });
  expect(document.activeElement).toBe(pickup);
  expect(fireEvent.keyDown(pickup, { key: "ArrowDown" })).toBe(false);
  expect(document.activeElement).toBe(later);
  fireEvent.keyDown(later, { key: "ArrowUp" });
  expect(document.activeElement).toBe(pickup);
  fireEvent.keyDown(pickup, { key: "ArrowRight" });
  expect(document.activeElement).toBe(daySlot);
  fireEvent.keyDown(daySlot, { key: "ArrowLeft" });
  expect(document.activeElement).toBe(pickup);
});

it("returns editor focus to the opener or the nearest remaining slot after deletion", async () => {
  const view = render(<Scheduler defaultMode="day" defaultDate="2026-06-09" defaultValue={[event]} showSidebar={false} />);
  const trigger = view.getByRole("button", { name: /Pickup/ });
  const [earlier, nearest] = view.container.querySelectorAll<HTMLButtonElement>(".c-scheduler__time-cell");
  vi.spyOn(trigger, "getBoundingClientRect").mockReturnValue(new DOMRect(20, 40, 70, 20));
  vi.spyOn(earlier, "getBoundingClientRect").mockReturnValue(new DOMRect(20, 10, 80, 20));
  vi.spyOn(nearest, "getBoundingClientRect").mockReturnValue(new DOMRect(20, 42, 80, 20));

  trigger.focus();
  fireEvent.click(trigger);
  const editor = view.getByRole("dialog");
  expect(editor.contains(document.activeElement)).toBe(true);
  fireEvent.click(within(editor).getAllByRole("button", { name: "取消" })[0]);
  await waitFor(() => expect(document.activeElement).toBe(trigger));

  fireEvent.click(trigger);
  fireEvent.click(view.getByRole("button", { name: "删除日程" }));
  expect(trigger.isConnected).toBe(false);
  await waitFor(() => expect(document.activeElement).toBe(nearest));
});

it("saves exclusive local calendar dates and preserves missing resource assignments", () => {
  const change = vi.fn();
  const source = { ...event, resourceIds: ["external", "dock"], resourceDetails: { external: { role: "Lead" } } };
  const view = render(<Scheduler defaultMode="agenda" defaultDate="2026-06-09" value={[source]}
    resources={resources} showAssignmentDetails onChange={change} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  fireEvent.click(view.getByLabelText("全天"));
  fireEvent.change(view.getByLabelText("结束（不含）"), { target: { value: "2026-06-11" } });
  fireEvent.change(view.getByRole("group", { name: "Dock" }).querySelector('input[type="number"]')!, { target: { value: "0.5" } });
  fireEvent.change(view.getByLabelText("标题"), { target: { value: "  " } });
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  expect(change.mock.lastCall?.[0][0]).toMatchObject({
    title: "无主题", start: "2026-06-09", end: "2026-06-11", allDay: true,
    resourceIds: ["external", "dock"], resourceDetails: { external: { role: "Lead" }, dock: { units: 0.5 } },
  });
  expect(source.resourceDetails).toEqual({ external: { role: "Lead" } });
});

it("duplicates the saved event and creates a timed milestone without changing the original", () => {
  const change = vi.fn();
  const view = render(<Scheduler defaultMode="agenda" defaultDate="2026-06-09" defaultValue={[event]} onChange={change} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  fireEvent.change(view.getByLabelText("标题"), { target: { value: "Unsaved" } });
  fireEvent.click(view.getByRole("button", { name: "复制日程" }));
  expect((view.getByLabelText("标题") as HTMLInputElement).value).toBe("Pickup");
  fireEvent.click(view.getByLabelText("里程碑"));
  expect(view.queryByLabelText("结束（不含）")).toBeNull();
  fireEvent.change(view.getByLabelText("开始"), { target: { value: "2026-06-09T11:15" } });
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  const [updated, context] = change.mock.lastCall!;
  const time = new Date(2026, 5, 9, 11, 15).toISOString();
  expect(context.type).toBe("create");
  expect(updated[0]).toMatchObject(event);
  expect(updated[1]).toMatchObject({ title: "Pickup", start: time, end: time, milestone: true, allDay: false });
  expect(updated[1].id).not.toBe(event.id);
});

it("assigns distinct new and duplicate event IDs without randomUUID", () => {
  const ref = createRef<SchedulerInstance>();
  const request = vi.fn();
  const now = 1781006400000;
  const existing = { ...event, id: `scheduler-${now}-1` };
  const view = render(<Scheduler ref={ref} editable={false} defaultMode="agenda" defaultDate="2026-06-09"
    value={[existing]} onEditorRequest={request} />);
  const clock = vi.spyOn(Date, "now").mockReturnValue(now);
  vi.stubGlobal("crypto", {});
  try {
    act(() => { expect(ref.current!.duplicateEvent(existing.id)).toBe(true); });
    fireEvent.click(view.getByRole("button", { name: "新建日程" }));
    expect(request.mock.calls).toEqual([
      [expect.objectContaining({ source: "duplicate", event: expect.objectContaining({ id: `scheduler-${now}-2`, title: event.title }) })],
      [expect.objectContaining({ source: "toolbar", event: expect.objectContaining({ id: `scheduler-${now}-3` }) })],
    ]);
  } finally {
    vi.unstubAllGlobals();
    clock.mockRestore();
  }
});

it("uses the same guards for external editor commands, duplication and controlled navigation", async () => {
  const ref = createRef<SchedulerInstance>();
  const request = vi.fn(), change = vi.fn(), dateChange = vi.fn();
  const guard = vi.fn(() => false);
  const value = [event, { id: "backlog", title: "Backlog" }, { ...event, id: "locked", readonly: true }];
  const view = render(<Scheduler ref={ref} editable={false} value={value} date="2026-06-09"
    onEditorRequest={request} onChange={(val) => change(val)} onDateChange={dateChange} beforeChange={guard} />);
  const handle = ref.current!;
  act(() => {
    expect(handle.duplicateEvent("missing")).toBe(false);
    expect(handle.duplicateEvent("locked")).toBe(false);
    expect(handle.duplicateEvent("backlog")).toBe(true);
    handle.goToDate(new Date(NaN));
    handle.goToDate(new Date(2026, 5, 30));
  });
  expect(request).toHaveBeenCalledTimes(1);
  expect(dateChange).toHaveBeenCalledExactlyOnceWith(new Date(2026, 5, 30));
  expect(request.mock.lastCall?.[0]).toMatchObject({ action: "create", source: "duplicate", readonly: false, event: { title: "Backlog" } });
  const draft = request.mock.lastCall![0].event;
  expect(draft.id).not.toBe("backlog");
  expect(draft.start).toBeUndefined();
  expect(change).not.toHaveBeenCalled();
  await act(async () => { expect(await handle.change({ type: "create", event: draft })).toBe(false); });
  expect(guard).toHaveBeenCalledOnce();
  expect(change).not.toHaveBeenCalled();
  view.rerender(<Scheduler ref={ref} editable={false} readOnly value={value} onEditorRequest={request} />);
  expect(ref.current).toBe(handle);
  expect(handle.duplicateEvent(event.id)).toBe(false);
  expect(request).toHaveBeenCalledTimes(1);
  view.unmount();
  expect(handle.duplicateEvent(event.id)).toBe(false);
});

it("keeps dates when toggling scheduling within the draft and clears both endpoints on unscheduling", () => {
  const change = vi.fn();
  const view = render(<Scheduler defaultMode="agenda" defaultDate="2026-06-09" defaultValue={[event]} onChange={change} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  const scheduled = view.getByLabelText("设置排期");
  const initial = (view.getByLabelText("开始") as HTMLInputElement).value;
  fireEvent.click(scheduled);
  expect(view.queryByLabelText("开始")).toBeNull();
  fireEvent.click(scheduled);
  expect((view.getByLabelText("开始") as HTMLInputElement).value).toBe(initial);
  fireEvent.click(scheduled);
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  expect(change.mock.lastCall?.[0][0]).toMatchObject({ start: undefined, end: undefined, allDay: false });
  expect(within(view.getByRole("main")).queryByRole("button", { name: /Pickup/ })).toBeNull();
  fireEvent.click(within(view.getByRole("complementary")).getByRole("button", { name: "Pickup" }));
  expect((view.getByLabelText("设置排期") as HTMLInputElement).checked).toBe(false);
});

it("runs detached save guards in order, locks the drawer, and lets a rejected draft retry", async () => {
  const change = vi.fn(), failure = vi.fn();
  const source = { ...event, metadata: { audit: { revision: 1 } } };
  let finish!: (allowed: boolean) => void;
  const first = vi.fn((context: SchedulerChangeContext) => {
    context.event.title = "Changed by guard";
    context.value[0].resourceIds!.push("other");
    (context.event.metadata!.audit as { revision: number }).revision = 2;
    return new Promise<boolean>(resolve => { finish = resolve; });
  });
  const second = vi.fn();
  const view = render(<Scheduler defaultMode="agenda" defaultDate="2026-06-09" defaultValue={[source]}
    beforeChange={[first, second]} onChangeError={failure}
    onChange={(next, ctx) => { change(next.map(item => ({ ...item, metadata: structuredClone(item.metadata) })), ctx); (next[0].metadata!.audit as { revision: number }).revision = 3; }} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  fireEvent.change(view.getByLabelText("标题"), { target: { value: "Approved" } });
  const form = view.getByLabelText("标题").closest("form")!;
  fireEvent.submit(form);
  fireEvent.submit(form);
  expect(first).toHaveBeenCalledTimes(1);
  expect((view.getByLabelText("标题") as HTMLInputElement).disabled).toBe(true);
  expect(view.getByRole("region").getAttribute("aria-busy")).toBe("true");
  await act(async () => finish(false));
  expect(change).not.toHaveBeenCalled();
  expect(second).not.toHaveBeenCalled();
  expect(failure).not.toHaveBeenCalled();
  fireEvent.submit(form);
  await act(async () => finish(true));
  expect(second.mock.lastCall?.[0].event.title).toBe("Approved");
  expect(second.mock.lastCall?.[0].event.metadata.audit.revision).toBe(1);
  expect(change).toHaveBeenCalledTimes(1);
  expect(change.mock.lastCall?.[0][0]).toMatchObject({ title: "Approved", resourceIds: ["dock"], metadata: source.metadata });
  expect(source.metadata.audit.revision).toBe(1);
});

it.each(["data", "permission"] as const)("discards a pending save after %s changes", async cause => {
  let finish!: () => void;
  const change = vi.fn(), failure = vi.fn();
  const guard = () => new Promise<void>(resolve => { finish = resolve; });
  const props = { defaultMode: "agenda", defaultDate: "2026-06-09", beforeChange: guard, onChange: change, onChangeError: failure } as const;
  const view = render(<Scheduler {...props} value={[event]} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  view.rerender(<Scheduler {...props} readOnly={cause === "permission"} value={[cause === "data" ? { ...event, title: "External update" } : event]} />);
  await act(async () => finish());
  expect(change).not.toHaveBeenCalled();
  expect(failure.mock.lastCall?.[0].code).toBe("stale");
  const alerts = view.getAllByRole("alert");
  expect(alerts).toHaveLength(2);
  expect(alerts[0].textContent).toBe(alerts[1].textContent);
  const form = view.getByLabelText("标题").closest("form")!;
  fireEvent.click(within(form).getByRole("button", { name: "取消" }));
  expect(view.queryAllByRole("alert")).toHaveLength(0);
});

it("keeps the editor from overwriting an external edit on the same event object", () => {
  const item = { ...event };
  const value = [item];
  const change = vi.fn(), error = vi.fn(), guard = vi.fn();
  const props = { defaultMode: "agenda", defaultDate: "2026-06-09", value, beforeChange: guard, onChange: change, onChangeError: error } as const;
  const view = render(<Scheduler {...props} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  fireEvent.change(view.getByLabelText("标题"), { target: { value: "Local draft" } });
  item.title = "External pickup";
  view.rerender(<Scheduler {...props} />);
  fireEvent.click(view.getByRole("button", { name: "保存" }));

  expect(error.mock.lastCall?.[0].code).toBe("stale");
  expect(guard).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(item.title).toBe("External pickup");
});

it("rejects an in-place data change during a guard and reports the original transaction baseline", async () => {
  const ref = createRef<SchedulerInstance>();
  const item = { ...event, metadata: { audit: { revision: 1 } } };
  const value = [item];
  const change = vi.fn(), error = vi.fn(), nextGuard = vi.fn();
  let finish!: (allowed: boolean) => void;
  const guard = vi.fn(() => new Promise<boolean>(resolve => { finish = resolve; }));
  const props = { ref, value, beforeTransaction: [guard, nextGuard], onTransaction: change, onTransactionError: error };
  const view = render(<Scheduler {...props} />);
  let pending!: Promise<boolean>;
  act(() => { pending = ref.current!.change({ type: "update", event: { ...item, title: "Rescheduled" } }); });
  item.metadata.audit.revision = 2;
  view.rerender(<Scheduler {...props} />);

  await act(async () => {
    finish(true);
    expect(await pending).toBe(false);
  });
  expect(nextGuard).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(error.mock.lastCall?.[0].code).toBe("stale");
  expect(error.mock.lastCall?.[1].previousValue[0].metadata.audit.revision).toBe(1);
});

it("reports guard exceptions with the original change, and ignores resolution after unmount", async () => {
  const error = new Error("Offline"), change = vi.fn(), failure = vi.fn();
  let finish!: () => void;
  const guard = vi.fn().mockRejectedValueOnce(error).mockImplementation(() => new Promise<void>(resolve => { finish = resolve; }));
  const view = render(<Scheduler defaultMode="agenda" defaultDate="2026-06-09" defaultValue={[event]}
    beforeChange={guard} onChangeError={failure} onChange={change} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  await act(async () => { fireEvent.click(view.getByRole("button", { name: "删除日程" })); });
  expect(failure).toHaveBeenCalledWith(error, expect.objectContaining({ type: "remove", event: expect.objectContaining({ id: event.id }) }));
  fireEvent.click(view.getByRole("button", { name: "删除日程" }));
  view.unmount();
  await act(async () => finish());
  expect(change).not.toHaveBeenCalled();
  expect(failure).toHaveBeenCalledTimes(1);
});

it("checks capacity before persistence and emits warnings only for accepted saves", () => {
  const guard = vi.fn(() => false), warning = vi.fn(), error = vi.fn(), change = vi.fn();
  const props = { defaultMode: "agenda", defaultDate: "2026-06-09", defaultValue: [event, { ...event, id: "b", title: "Unload" }],
    resources: [{ ...resources[0], capacity: 1 }], allowOverlap: false, onRuleWarning: warning, onChange: change, onChangeError: error } as const;
  const view = render(<Scheduler {...props} rulePolicy={{ conflict: "warn" }} beforeChange={guard} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  expect(error.mock.lastCall?.[0]).toMatchObject({ code: "capacity", capacityIssues: [expect.objectContaining({ resourceId: "dock" })] });
  expect(guard).not.toHaveBeenCalled();
  expect(warning).not.toHaveBeenCalled();
  view.rerender(<Scheduler {...props} rulePolicy={{ capacity: "allow", conflict: "warn" }} />);
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  expect(warning.mock.lastCall?.[0]).toEqual([expect.objectContaining({ code: "conflict" })]);
  expect(change.mock.lastCall?.[1].conflicts).toEqual([{ eventId: "b", resourceIds: ["dock"] }]);
  expect(view.getAllByRole("status").map(item => item.textContent)).toContain("该资源在此时段已有日程，请调整时间。");
});

it.each(["throw", "reject"] as const)("keeps the transaction result and notifies every observer when a callback can %s", async failure => {
  const ref = createRef<SchedulerInstance>();
  const reportError = vi.fn();
  const guardError = new Error("Persistence unavailable");
  const beforeTransaction = vi.fn().mockRejectedValueOnce(guardError).mockResolvedValueOnce(true);
  const observerErrors = ["change error","transaction error","warning","change","transaction"]
    .map(name=>new Error("Observer failed: " + name));
  const [onChangeError,onTransactionError,onRuleWarning,onChange,onTransaction] = observerErrors.map(error =>
    vi.fn(() => {
      if (failure === "throw") throw error;
      return Promise.reject(error);
    }));
  vi.stubGlobal("reportError",reportError);
  try {
    const view = render(<Scheduler ref={ref} defaultDate="2026-06-09" defaultMode="agenda"
      defaultValue={[event,{...event,id:"b",title:"Unload"}]} resources={resources}
      allowOverlap={false} rulePolicy={{conflict:"warn",capacity:"allow"}} beforeTransaction={beforeTransaction}
      {...{onChangeError,onTransactionError,onRuleWarning,onChange,onTransaction}}/>);
    const change = {type:"update" as const,event:{...event,title:"Rescheduled"}};
    await act(async()=>{
      await expect(ref.current!.change(change)).resolves.toBe(false);
    });
    expect(onChangeError).toHaveBeenCalledExactlyOnceWith(guardError,expect.objectContaining({event:change.event}));
    expect(onTransactionError).toHaveBeenCalledExactlyOnceWith(guardError,expect.objectContaining({action:"change"}));
    expect(onChange).not.toHaveBeenCalled();
    expect(onTransaction).not.toHaveBeenCalled();
    expect(view.getByRole("button",{name:/Pickup/})).toBeTruthy();
    expect(view.getByRole("region").getAttribute("aria-busy")).toBe("false");
    await act(async()=>{
      await expect(ref.current!.change(change)).resolves.toBe(true);
    });
    expect(onRuleWarning).toHaveBeenCalledExactlyOnceWith([expect.objectContaining({code:"conflict"})]);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onTransaction).toHaveBeenCalledTimes(1);
    expect(view.getByRole("button",{name:/Rescheduled/})).toBeTruthy();
    expect(reportError.mock.calls).toEqual(observerErrors.map(error=>[error]));
  } finally {
    vi.unstubAllGlobals();
  }
});

it("checks milestone instants at blackout boundaries and rejects invalid availability despite an allow policy", () => {
  const error = vi.fn(), change = vi.fn();
  const at = event.start;
  const props = { defaultMode: "agenda", defaultDate: "2026-06-09", defaultValue: [{ ...event, end: at, milestone: true }],
    onChangeError: error, onChange: change } as const;
  const view = render(<Scheduler {...props} disabledRanges={[{ id: "hold", start: at, end: event.end }]} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  expect(error.mock.lastCall?.[0]).toMatchObject({ code: "unavailable", issues: [{ code: "disabled-range", rangeId: "hold" }] });
  view.rerender(<Scheduler {...props} rulePolicy={{ unavailable: "allow" }} disabledRanges={[{ id: "hold", start: at, end: at }]} />);
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  expect(error.mock.lastCall?.[0].issues[0].code).toBe("invalid-config");
  view.rerender(<Scheduler {...props} disabledRanges={[{ id: "hold", start: "2026-06-09T07:00", end: at }]} />);
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  expect(change).toHaveBeenCalledTimes(1);
});

it.each(["approve", "reject"] as const)("retires an old %s result when the scheduler is shown again", async result => {
  const api = createRef<SchedulerInstance>();
  const gates: { resolve: (value: boolean) => void; reject: (reason: Error) => void }[] = [];
  const guard = vi.fn(() => new Promise<boolean>((resolve, reject) => gates.push({resolve, reject})));
  const change = vi.fn(), error = vi.fn();
  const scheduler = (mode: "visible" | "hidden") => <StrictMode><Activity mode={mode}>
    <Scheduler ref={api} defaultMode="agenda" defaultDate="2026-06-09" defaultValue={[event]}
      history beforeChange={guard} onChange={change} onChangeError={error} />
  </Activity></StrictMode>;
  const view = render(scheduler("visible"));
  const pending = () => view.container.querySelector(".c-scheduler")?.getAttribute("aria-busy");
  const saved = api.current!;
  let old!: Promise<boolean>;
  act(() => { old = saved.change({type:"remove",event}); });
  expect(pending()).toBe("true");

  view.rerender(scheduler("hidden"));
  view.rerender(scheduler("visible"));
  expect(pending()).toBe("false");
  let latest!: Promise<boolean>;
  act(() => { latest = saved.change({type:"update",event:{...event,title:"Revised pickup"}}); });
  expect(guard).toHaveBeenCalledTimes(2);
  expect(pending()).toBe("true");

  await act(async () => {
    if (result === "approve") gates[0]!.resolve(true);
    else gates[0]!.reject(new Error("Retired guard"));
    expect(await old).toBe(false);
  });
  expect(pending()).toBe("true");
  expect(change).not.toHaveBeenCalled();
  expect(error).not.toHaveBeenCalled();

  await act(async () => {
    gates[1]!.resolve(true);
    expect(await latest).toBe(true);
  });
  expect(pending()).toBe("false");
  expect(change).toHaveBeenCalledOnce();
  expect(change.mock.calls[0]?.[0]).toMatchObject([{id:"a", title:"Revised pickup"}]);
  expect(saved.canUndo).toBe(true);
});

it("rejects saving after a resource capacity change during a guard", async () => {
  let finish!: () => void;
  const guard = () => new Promise<void>(resolve => { finish = resolve; });
  const error = vi.fn(), change = vi.fn();
  const props = { defaultMode: "agenda", defaultDate: "2026-06-09", defaultValue: [event], beforeChange: guard, onChangeError: error, onChange: change } as const;
  const view = render(<Scheduler {...props} resources={resources} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  view.rerender(<Scheduler {...props} resources={[{ ...resources[0], capacity: 0 }]} />);
  await act(async () => finish());
  expect(error.mock.lastCall?.[0].code).toBe("stale");
  expect(change).not.toHaveBeenCalled();
});

it("prevents deleting a predecessor used by another event", () => {
  const change = vi.fn(), error = vi.fn(), guard = vi.fn();
  const later = { ...event, id: "next", title: "Review", start: event.end, end: "2026-06-09T10:00" };
  const view = render(<Scheduler defaultDate="2026-06-09" defaultMode="agenda" defaultValue={[event, later]}
    dependencies={[{ id: "order", fromId: event.id, toId: later.id }]} beforeChange={guard} onChange={change} onChangeError={error} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  fireEvent.click(view.getByRole("button", { name: "删除日程" }));
  expect(error.mock.lastCall?.[0].code).toBe("dependency");
  expect(change).not.toHaveBeenCalled();
  expect(guard).not.toHaveBeenCalled();
});

it("marks only the affected resource and hour in the timeline", () => {
  const view = render(<Scheduler defaultMode="resource-timeline" defaultScale="hour" defaultDate="2026-06-09"
    resources={[...resources, { id: "office", label: "Office" }]}
    disabledRanges={[{ id: "repair", start: event.start, end: event.end, resourceIds: ["dock"] }]} />);
  const marked = view.container.querySelectorAll(".c-scheduler__cell--unavailable");
  expect(marked).toHaveLength(1);
  expect(marked[0].getAttribute("data-scheduler-resource")).toBe("dock");
  expect(new Date(marked[0].getAttribute("data-scheduler-date")!).getHours()).toBe(8);
});

it("keeps controlled selection across views and delegates ordinary clicks after leaving selection mode", async () => {
  const select = vi.fn(), click = vi.fn();
  const props = { defaultMode: "agenda", defaultDate: "2026-06-09", value: [event], resources, selectable: true,
    selectedKeys: ["missing", event.id, event.id], onSelectedKeysChange: select, onEventClick: click, readOnly: true } as const;
  const view = render(<Scheduler {...props} />);
  fireEvent.click(view.getByRole("checkbox", { name: "多选" }));
  fireEvent.click(view.getByRole("button", { name: /Pickup/, pressed: true }));
  expect(select.mock.calls).toEqual([[[]]]);
  expect(click).not.toHaveBeenCalled();
  expect(view.getByText("已选 1")).toBeTruthy();
  await chooseToolbarOption(view.getByRole("combobox", { name: "任务日程" }), "资源时间线");
  expect(view.getByRole("button", { name: "Pickup", pressed: true })).toBeTruthy();
  expect((view.getByRole("button", { name: "后移一天" }) as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(view.getByRole("checkbox", { name: "多选" }));
  fireEvent.click(view.getByRole("button", { name: "Pickup" }));
  expect(click).toHaveBeenCalledTimes(1);
});

it("moves selected events in a single transaction and preserves elapsed and all-day duration", async () => {
  const change = vi.fn(), batch = vi.fn(), singleGuard = vi.fn();
  const allDay = { id: "delivery", title: "Freight", start: "2026-06-08", end: "2026-06-10", allDay: true };
  const guard = vi.fn(() => true);
  const view = render(<Scheduler selectable defaultSelectedKeys={[event.id, allDay.id]} defaultMode="agenda" defaultDate="2026-06-09"
    defaultValue={[event, allDay]} beforeTransaction={guard} beforeChange={singleGuard} onChange={change} onTransaction={batch} />);
  fireEvent.click(view.getByRole("checkbox", { name: "多选" }));
  await act(async () => { fireEvent.click(view.getByRole("button", { name: "后移一天" })); });
  expect(singleGuard).not.toHaveBeenCalled();
  expect(change).toHaveBeenCalledTimes(1);
  expect(change.mock.lastCall).toHaveLength(1);
  expect(guard).toHaveBeenCalledTimes(1);
  expect(batch).toHaveBeenCalledTimes(1);
  const [next, context] = batch.mock.lastCall!;
  expect(next[0].start).toBe(new Date(2026, 5, 10, 8).toISOString());
  expect(next[1]).toMatchObject({ start: "2026-06-09", end: "2026-06-11" });
  expect(context.previousValue).toEqual([expect.objectContaining(event), expect.objectContaining(allDay)]);
  expect(context.changes.map((item: SchedulerChangeContext) => item.type)).toEqual(["move", "move"]);
});

it("rejects an entire batch on a read-only member and requires a batch guard for multi-event persistence", () => {
  const update = vi.fn(), error = vi.fn(), guard = vi.fn();
  const second = { ...event, id: "b", title: "Inspect" };
  const props = { selectable: true, defaultSelectedKeys: [event.id, second.id], defaultMode: "agenda", defaultDate: "2026-06-09", onTransactionError: error, onChange: (val: SchedulerEvent[]) => update(val) } as const;
  const view = render(<Scheduler {...props} value={[event, { ...second, readonly: true }]} />);
  fireEvent.click(view.getByRole("checkbox", { name: "多选" }));
  fireEvent.click(view.getByRole("button", { name: "删除所选" }));
  expect(error.mock.lastCall?.[0].code).toBe("readonly");
  view.rerender(<Scheduler {...props} value={[event, second]} beforeChange={guard} />);
  fireEvent.click(view.getByRole("button", { name: "删除所选" }));
  expect(error.mock.lastCall?.[0].code).toBe("transaction-hook-required");
  expect(guard).not.toHaveBeenCalled();
  expect(update).not.toHaveBeenCalled();
});

it("applies sequential instance transactions to the latest local events before rerender", async () => {
  const ref = createRef<SchedulerInstance>(), update = vi.fn(), error = vi.fn();
  const view = render(<Scheduler ref={ref} defaultMode="agenda" defaultDate="2026-06-09" onChange={(val) => update(val)} onTransactionError={error} />);
  const run = ref.current!.transaction;
  await act(async () => {
    expect(await run([{ type: "create", event }])).toBe(true);
    expect(await run([{ type: "create", event: { ...event, id: "b", title: "  " } }])).toBe(true);
    expect(await run([{ type: "create", event }])).toBe(false);
    expect(await run([])).toBe(false);
  });
  expect(update.mock.lastCall?.[0].map((item: SchedulerEvent) => item.title)).toEqual(["Pickup", "无主题"]);
  expect(error.mock.calls.map(([cause]) => cause.code)).toEqual(["duplicate-id", "invalid-event"]);
  expect(view.getByRole("button", { name: /Pickup/ })).toBeTruthy();
  view.unmount();
  expect(await run([{ type: "remove", event }])).toBe(false);
});

it("reads controlled state on every ref call, including when a parent does not accept a proposal", async () => {
  const ref = createRef<SchedulerInstance>(), update = vi.fn();
  const view = render(<Scheduler ref={ref} value={[]} onChange={(val) => update(val)} />);
  const run = ref.current!.transaction;
  await act(async () => {
    expect(await run([{ type: "create", event }])).toBe(true);
    expect(await run([{ type: "remove", event }])).toBe(false);
  });
  view.rerender(<Scheduler ref={ref} value={[event]} onChange={(val) => update(val)} />);
  expect(ref.current!.transaction).toBe(run);
  await act(async () => { expect(await run([{ type: "remove", event }])).toBe(true); });
  view.rerender(<Scheduler ref={ref} value={[event]} readOnly onChange={(val) => update(val)} />);
  expect(await run([{ type: "remove", event }])).toBe(false);
  expect(update).toHaveBeenCalledTimes(2);
});

it("preserves an open draft during independent ref operations and refuses a concurrent transaction", async () => {
  const ref = createRef<SchedulerInstance>();
  let permit!: (allowed: boolean) => void;
  const guard = vi.fn(() => new Promise<boolean>(resolve => { permit = resolve; }));
  const view = render(<Scheduler ref={ref} defaultMode="agenda" defaultDate="2026-06-09" defaultValue={[event]} beforeTransaction={guard} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  fireEvent.change(view.getByLabelText("标题"), { target: { value: "Draft" } });
  await act(async () => {
    const inFlight = ref.current!.transaction([{ type: "create", event: { ...event, id: "backup" } }]);
    expect(await ref.current!.transaction([{ type: "remove", event }])).toBe(false);
    permit(true);
    expect(await inFlight).toBe(true);
  });
  expect((view.getByLabelText("标题") as HTMLInputElement).value).toBe("Draft");
  expect(guard).toHaveBeenCalledTimes(1);
  await act(async () => {
    fireEvent.click(view.getByRole("button", { name: "保存" }));
    permit(true);
  });
  expect(guard).toHaveBeenCalledTimes(2);
  expect(view.getByRole("button", { name: /Draft/ })).toBeTruthy();

});

it("restores deleted items in order, redoes the batch and discards redo on a new edit", async () => {
  const ref = createRef<SchedulerInstance>(), tx = vi.fn();
  const second = { ...event, id: "b" }, third = { ...event, id: "c" };
  const view = render(<Scheduler history ref={ref} defaultValue={[event, second, third]} onTransaction={tx} />);
  const api = ref.current!;
  await act(async () => {
    expect(await api.transaction([{ type: "remove", event }, { type: "remove", event: third }])).toBe(true);
    expect(api.canUndo).toBe(true);
    expect(await api.undo()).toBe(true);
    expect(tx.mock.lastCall?.[0].map((item: SchedulerEvent) => item.id)).toEqual(["a", "b", "c"]);
    expect(tx.mock.lastCall?.[1].action).toBe("undo");
    expect(await api.redo()).toBe(true);
    expect(tx.mock.lastCall?.[0].map((item: SchedulerEvent) => item.id)).toEqual(["b"]);
    expect(tx.mock.lastCall?.[1].action).toBe("redo");
    expect(await api.undo()).toBe(true);
    expect(await api.transaction([{ type: "update", event: { ...second, title: "New" } }])).toBe(true);
    expect(api.canRedo).toBe(false);
  });
  expect((view.getByRole("button", { name: "重做" }) as HTMLButtonElement).disabled).toBe(true);
});

it("records controlled history only when the parent accepts the proposed list and clears history on external replacement", async () => {
  const ref = createRef<SchedulerInstance>(), update = vi.fn();
  const field = (value: SchedulerEvent[]) => <Scheduler ref={ref} history value={value} onChange={(val) => update(val)} />;
  const view = render(field([event]));
  const api = ref.current!;
  await act(async () => { expect(await api.transaction([{ type: "update", event: { ...event, title: "Revised" } }])).toBe(true); });
  expect(api.canUndo).toBe(false);
  view.rerender(field(update.mock.lastCall![0].map((item: SchedulerEvent) => ({ ...item }))));
  expect(api.canUndo).toBe(true);
  await act(async () => { expect(await api.undo()).toBe(true); });
  expect(api.canRedo).toBe(false);
  view.rerender(field(update.mock.lastCall![0]));
  expect(api.canRedo).toBe(true);
  view.rerender(field([{ ...event, title: "External edit" }]));
  expect(api.canRedo).toBe(false);
  expect(api.canUndo).toBe(false);
});

it("discards an unaccepted undo on hide and treats a late controlled value as external", async () => {
  const ref = createRef<SchedulerInstance>(), update = vi.fn();
  const original = [event], accepted = [{...event, title:"Accepted"}];
  const field = (mode: "visible" | "hidden", value: SchedulerEvent[]) =>
    <Activity mode={mode}><Scheduler ref={ref} history defaultMode="agenda" defaultDate="2026-06-09"
      value={value} onChange={(val) => update(val)} /></Activity>;
  const view = render(field("visible", original));
  const api = ref.current!;
  await act(async () => { expect(await api.change({type:"update", event:accepted[0]!})).toBe(true); });
  view.rerender(field("visible", accepted));
  expect(api.canUndo).toBe(true);
  await act(async () => { expect(await api.undo()).toBe(true); });
  const late = update.mock.lastCall![0];
  expect(api.canUndo).toBe(false);
  expect(api.canRedo).toBe(false);

  view.rerender(field("hidden", accepted));
  view.rerender(field("visible", accepted));
  expect(api.canUndo).toBe(true);
  expect(api.canRedo).toBe(false);
  view.rerender(field("visible", late));
  expect(api.canUndo).toBe(false);
  expect(api.canRedo).toBe(false);
});

it("restores accepted history when a newer transaction rejects an outstanding proposal", async () => {
  const ref = createRef<SchedulerInstance>(), update = vi.fn();
  const accepted = {...event, title:"Accepted"};
  const field = (value: SchedulerEvent[]) => <Scheduler ref={ref} history defaultMode="agenda" defaultDate="2026-06-09"
    value={value} onChange={(val) => update(val)} beforeChange={change => change.event.title !== "Rejected"} />;
  const view = render(field([event]));
  const api = ref.current!;
  await act(async () => { expect(await api.change({type:"update",event:accepted})).toBe(true); });
  view.rerender(field([accepted]));
  expect(api.canUndo).toBe(true);
  await act(async () => { expect(await api.undo()).toBe(true); });
  expect(api.canUndo).toBe(false);

  await act(async () => { expect(await api.change({type:"update",event:{...event,title:"Rejected"}})).toBe(false); });
  expect(update).toHaveBeenCalledTimes(2);
  expect(api.canUndo).toBe(true);
  expect(api.canRedo).toBe(false);
});

it("keeps rejected undo available and trims history to the configured limit", async () => {
  const ref = createRef<SchedulerInstance>();
  let allowUndo = false;
  render(<Scheduler ref={ref} history historyLimit={1} defaultValue={[event]} beforeTransaction={context => context.action !== "undo" || allowUndo} />);
  const api = ref.current!;
  await act(async () => {
    for (const title of ["First", "Second"]) expect(await api.transaction([{ type: "update", event: { ...event, title } }])).toBe(true);
    expect(await api.undo()).toBe(false);
    expect(api.canUndo).toBe(true);
    allowUndo = true;
    expect(await api.undo()).toBe(true);
    expect(api.canUndo).toBe(false);
    expect(api.canRedo).toBe(true);
  });
});

const dimensions = [{ id: "room", label: "Room" }, { id: "team", label: "Team" }];
const directory = [{ id: "dock", label: "Dock", dimensionId: "room" }, { id: "office", label: "Office", dimensionId: "room" },
  { id: "east", label: "East", dimensionId: "team" }, { id: "west", label: "West", dimensionId: "team" }];
it("replaces only one assignment dimension, retaining unresolved IDs and other assignment details", () => {
  const update = vi.fn();
  const source = { ...event, resourceIds: ["dock", "outside", "east"], resourceDetails: { east: { role: "Lead" } } };
  const view = render(<Scheduler defaultMode="agenda" defaultDate="2026-06-09" defaultValue={[source]} resources={directory}
    resourceDimensions={dimensions} onChange={(val) => update(val)} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  const drawer = within(view.getByRole("dialog"));
  const rooms = drawer.getByRole("listbox", { name: "Room" }) as HTMLSelectElement;
  rooms.options[0].selected = false;
  rooms.options[1].selected = true;
  fireEvent.change(rooms);
  expect((drawer.getByRole("option", { name: "outside" }) as HTMLOptionElement).selected).toBe(true);
  fireEvent.click(drawer.getByRole("button", { name: "保存" }));
  expect(update.mock.lastCall?.[0][0]).toMatchObject({ resourceIds: ["outside", "east", "office"], resourceDetails: source.resourceDetails });
});
it("combines resource filters across dimensions, search and controlled axis selection", async () => {
  const axisChange = vi.fn(), filterChange = vi.fn();
  const data = [{ ...event, title: "Inspect east", resourceIds: ["dock", "east"] },
    { ...event, id: "b", title: "Inspect west", resourceIds: ["office", "west"] }];
  const props = { defaultMode: "resource-timeline", defaultDate: "2026-06-09", value: data, resources: directory,
    resourceDimensions: dimensions, resourceDimension: "room", onResourceDimensionChange: axisChange, onResourceFiltersChange: filterChange } as const;
  const view = render(<Scheduler {...props} resourceFilters={{ team: ["east"] }} />);
  const axis = view.getByRole("combobox", { name: "展示维度" });
  await chooseToolbarOption(axis, "Team");
  expect(axisChange).toHaveBeenCalledWith("team");
  expect((axis as HTMLInputElement).value).toBe("Room");
  expect(view.queryByRole("button", { name: "Inspect west" })).toBeNull();
  const sidebar = within(view.getByRole("complementary"));
  fireEvent.change(sidebar.getByRole("listbox", { name: "Room" }), { target: { value: "office" } });
  expect(filterChange.mock.lastCall?.[0]).toEqual({ team: ["east"], room: ["office"] });
  view.rerender(<Scheduler {...props} resourceFilters={filterChange.mock.lastCall?.[0]} />);
  expect(view.queryByRole("button", { name: "Inspect east" })).toBeNull();
  view.rerender(<Scheduler {...props} resourceFilters={{ room: ["dock", "office"] }} />);
  fireEvent.change(sidebar.getByRole("searchbox"), { target: { value: "WEST" } });
  expect(view.getByRole("button", { name: "Inspect west" })).toBeTruthy();
  expect(view.queryByRole("button", { name: "Inspect east" })).toBeNull();
});

it("reclassifies unresolved assignments if the resource directory changes while editing", () => {
  const update = vi.fn();
  const source = { ...event, resourceIds: ["dock", "legacy"] };
  const props = { defaultMode: "agenda", defaultDate: "2026-06-09", defaultValue: [source], resourceDimensions: dimensions,
    onChange: (val: SchedulerEvent[]) => update(val), showSidebar: false } as const;
  const view = render(<Scheduler {...props} resources={directory} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  const other = view.getByRole("listbox", { name: "其他资源" }) as HTMLSelectElement;
  expect(other.selectedOptions[0].value).toBe("legacy");
  view.rerender(<Scheduler {...props} resources={[...directory, { id: "legacy", label: "Night crew", dimensionId: "team" }]} />);
  expect(view.queryByRole("listbox", { name: "其他资源" })).toBeNull();
  const team = view.getByRole("listbox", { name: "Team" }) as HTMLSelectElement;
  expect(team.selectedOptions[0].textContent).toBe("Night crew");
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  expect(update.mock.lastCall?.[0][0].resourceIds).toEqual(["dock", "legacy"]);
});

it("matches all grouped row assignments and saves the real resource IDs for a new shift", () => {
  const click = vi.fn(), update = vi.fn();
  const view = render(<Scheduler defaultMode="resource-timeline" defaultDate="2026-06-09" resources={directory}
    resourceDimension="room" resourceDimensions={dimensions} resourceGroupDimensions={["room", "team"]}
    defaultValue={[{ ...event, resourceIds: ["east", "west", "dock"] }]} onCellClick={click} onChange={(val) => update(val)} />);
  expect(view.queryByRole("combobox", { name: "展示维度" })).toBeNull();
  expect(view.getAllByRole("button", { name: "Pickup" })).toHaveLength(2);
  fireEvent.click(view.getByRole("button", { name: "Dock (2)" }));
  expect(view.queryByRole("button", { name: "Pickup" })).toBeNull();
  fireEvent.click(view.getAllByRole("button", { name: /Office \/ West/ })[0]);
  expect(click.mock.lastCall?.[0]).toEqual({ date: expect.any(Date), resourceId: undefined, resourceIds: ["office", "west"] });
  fireEvent.change(view.getByLabelText("标题"), { target: { value: "New shift" } });
  fireEvent.click(view.getByRole("button", { name: "保存" }));
  expect(update.mock.lastCall?.[0]).toContainEqual(expect.objectContaining({ title: "New shift", resourceIds: ["office", "west"] }));
});

it("filters grouped rows, respects disabled parents and falls back for duplicate or unknown dimensions", () => {
  const props = { defaultMode: "resource-timeline", defaultDate: "2026-06-09", resourceDimensions: dimensions,
    resources: directory.map(item => ({ ...item, disabled: item.id === "dock" })),
    resourceDimension: "room", resourceFilters: { team: ["east"] } } satisfies SchedulerProps;
  const view = render(<Scheduler {...props} resourceGroupDimensions={["room", "team"]} />);
  expect(view.queryByRole("button", { name: /Dock \/ West/ })).toBeNull();
  expect((view.getAllByRole("button", { name: /Dock \/ East/ })[0] as HTMLButtonElement).disabled).toBe(true);
  for (const invalid of [["room", "room"], ["room", "unknown"]]) {
    view.rerender(<Scheduler {...props} resourceGroupDimensions={invalid} />);
    expect(view.getByRole("combobox", { name: "展示维度" })).toBeTruthy();
    expect(view.container.querySelectorAll(".c-scheduler__timeline-row")).toHaveLength(2);
  }
});

it("groups nonadjacent resources by key and waits for controlled expansion before revealing the rows", () => {
  const onExpandedKeysChange = vi.fn(), onCellClick = vi.fn();
  const props = { resources: directory, defaultMode: "resource-timeline", defaultDate: "2026-06-09",
    resourceGroupBy: (item: { id: string }) => ["dock", "east"].includes(item.id) ? "North" : "",
    onExpandedKeysChange, onCellClick } satisfies SchedulerProps;
  const view = render(<Scheduler {...props} expandedKeys={["North"]} />);
  const labels = () => [...view.container.querySelectorAll(".c-scheduler__resource-label")].map(el => el.textContent);
  expect(labels()).toEqual(["Dock", "East"]);
  fireEvent.click(view.getByRole("button", { name: "未分配 (2)" }));
  expect(onExpandedKeysChange).toHaveBeenCalledWith(["North", ""]);
  expect(labels()).toEqual(["Dock", "East"]);
  view.rerender(<Scheduler {...props} expandedKeys={onExpandedKeysChange.mock.lastCall?.[0]} />);
  expect(labels()).toEqual(["Dock", "East", "Office", "West"]);
  fireEvent.click(view.getAllByRole("button", { name: /未分配 \/ West/ })[0]);
  expect(onCellClick.mock.lastCall?.[0]).toEqual({ date: expect.any(Date), resourceId: "west" });
});

it("passes original grouped resources and the displayed date to public header and grid renderers", () => {
  const header: NonNullable<SchedulerProps["renderResourceHeader"]> = ({ date, resource, resources }) =>
    <span>{schedulerDateKey(date)} {resources?.map(item => item.id).join("/")} {resource?.label}</span>;
  const props = { defaultDate: "2026-06-09", resources: directory, resourceDimensions: dimensions,
    resourceGroupDimensions: ["room", "team"], renderResourceHeader: header,
    renderColumnBackground: ({ resource }) => <span>Zone {resource?.label}</span> } satisfies SchedulerProps;
  const view = render(<Scheduler {...props} mode="resource-timeline" />);
  expect(view.getByText("2026-06-09 dock/east East")).toBeTruthy();
  view.rerender(<Scheduler {...props} mode="resource-day" />);
  expect(view.getByText("2026-06-09 Dock")).toBeTruthy();
  expect(view.getByText("Zone Dock")).toBeTruthy();
});

it("summarizes each real resource using the full range and schedule under filtering and cross grouping", () => {
  const data = [{ ...event, resourceIds: ["dock", "east"], resourceDetails: { dock: { units: 2 } } },
    { ...event, id: "other", title: "Hidden", resourceIds: ["dock", "west"] }];
  const props = { defaultMode: "resource-timeline", defaultScale: "hour", defaultDate: "2026-06-09", value: data,
    resources: directory.map(r => ({ ...r, capacity: r.id === "dock" ? 4 : r.id === "east" ? 0 : undefined })),
    resourceDimensions: dimensions, resourceGroupDimensions: ["room", "team"], resourceFilters: { team: ["east"], room: ["dock"] } } satisfies SchedulerProps;
  const view = render(<Scheduler {...props} />);
  expect(view.queryByRole("progressbar")).toBeNull();
  view.rerender(<Scheduler {...props} showResourceLoad />);
  expect(view.queryByRole("button", { name: "Hidden" })).toBeNull();
  expect(view.getByText("Dock: 3 / 4")).toBeTruthy();
  expect(view.getByText("East: 1 / 0")).toBeTruthy();
  expect(view.getByText("范围利用率 3.1%")).toBeTruthy();
  expect(view.getAllByRole("progressbar", { name: "峰值占用" }).map(el => el.getAttribute("aria-valuenow"))).toEqual(["75", "100"]);
  view.rerender(<Scheduler {...props} showResourceLoad value={[]} />);
  expect(view.getByText("范围利用率 0.0%")).toBeTruthy();
  expect(view.getAllByRole("progressbar").map(el => el.getAttribute("aria-valuenow"))).toEqual(["0", "0"]);
  view.rerender(<Scheduler {...props} showResourceLoad resourceGroupDimensions={[]} resourceFilters={{ team: ["west"] }} resourceDimension="team" />);
  expect(view.getByText("West: 1 / ∞")).toBeTruthy();
  expect(view.queryByRole("progressbar")).toBeNull();
});

it("moves a timeline shift across grouped rows with its assignment details and original local time", () => {
  const update = vi.fn();
  const source = { ...event, resourceIds: ["dock", "east", "other"], resourceDetails: { dock: { units: 2 }, east: { role: "Lead" } } };
  const view = render(<Scheduler defaultMode="resource-timeline" defaultDate="2026-06-09" resources={directory}
    resourceDimensions={dimensions} resourceGroupDimensions={["room", "team"]} defaultValue={[source]} onChange={update} />);
  fireEvent.dragStart(view.getByRole("button", { name: "Pickup" }));
  const target = view.getAllByRole("button", { name: /Office \/ West/ })[2];
  fireEvent.drop(target);
  const change = update.mock.lastCall?.[1];
  expect(change).toMatchObject({ type: "move", event: { resourceIds: ["other", "office", "west"],
    resourceDetails: { office: { units: 2 }, west: { role: "Lead" } } } });
  expect(Object.keys(change.event.resourceDetails).sort()).toEqual(["office", "west"]);
  expect(new Date(change.event.start).getHours()).toBe(8);
  expect(schedulerDateKey(change.event.start)).toBe(schedulerDateKey(target.dataset.schedulerDate!));
});

it("moves just one recurrence across grouped resources and announces the saved drop", async () => {
  const api = createRef<SchedulerInstance>();
  const series: SchedulerRecurringEvent[] = [{
    event: { ...event, resourceIds: ["dock", "east"], resourceDetails: { dock: { units: 2 }, east: { role: "Lead" } } },
    rule: { frequency: "daily", count: 3 },
  }];
  const range = getSchedulerRange("2026-06-09", "resource-timeline");
  const [first, ...remaining] = expandSchedulerRecurrences(series, range);
  expect(remaining).toHaveLength(2);
  const onChange = vi.fn();
  let approve!: (accepted: boolean) => void;
  const approval = new Promise<boolean>(resolve => { approve = resolve; });
  const beforeTransaction = vi.fn().mockReturnValueOnce(approval).mockReturnValue(true);

  function Calendar() {
    const [exceptions, setExceptions] = useState<SchedulerRecurrenceException[]>([]);
    const occurrences = expandSchedulerRecurrences(series, range, { exceptions });
    return <Scheduler ref={api} value={occurrences} history defaultMode="resource-timeline" defaultDate="2026-06-09"
      resources={directory} resourceDimensions={dimensions} resourceGroupDimensions={["room", "team"]}
      beforeTransaction={beforeTransaction} renderEvent={item => <span data-occurrence={item.id}>{item.title}</span>}
      onChange={(next, ctx) => {
        const [change] = diffSchedulerEvents(occurrences, next);
        const original = occurrences.find(item => item.id === change.event.id)!;
        setExceptions(setSchedulerRecurrenceException(exceptions, original, change.event));
        onChange(next, ctx);
      }} />;
  }

  const view = render(<Calendar />);
  const card = view.getAllByRole("button", { name: "Pickup" })
    .find(button => button.querySelector("[data-occurrence]")?.getAttribute("data-occurrence") === first.id)!;
  const destination = view.getAllByRole("button", { name: /Office \/ West/ })
    .find(button => schedulerDateKey(button.dataset.schedulerDate!) === schedulerDateKey(first.start!))!;
  fireEvent.dragStart(card);
  fireEvent.drop(destination);
  expect(beforeTransaction).toHaveBeenCalledTimes(1);
  expect(onChange).not.toHaveBeenCalled();
  expect(view.getByRole("status").textContent).toBe("正在保存…");

  await act(async () => { approve(true); });
  expect(onChange.mock.lastCall?.[1]).toMatchObject({ type: "move", event: {
    id: first.id, seriesId: first.seriesId, originalStart: first.originalStart, resourceIds: ["office", "west"],
    resourceDetails: { office: { units: 2 }, west: { role: "Lead" } },
  } });
  expect(onChange.mock.lastCall?.[0].slice(1)).toEqual(remaining);
  expect(view.getByRole("status").textContent).toBe("日程已更新");
  expect(api.current!.canUndo).toBe(true);
  await act(async () => { expect(await api.current!.undo()).toBe(true); });
  expect(onChange.mock.lastCall?.[0]).toEqual([first, ...remaining]);
});

it("resizes an hourly shift at either edge and ignores a drop after an external edit", () => {
  const update = vi.fn();
  const props = { defaultMode: "resource-timeline", defaultDate: "2026-06-09", defaultScale: "hour", resources, onChange: update } as const;
  const view = render(<Scheduler {...props} value={[event]} />);
  const cells = view.container.querySelectorAll("button[data-scheduler-resource=dock]");
  fireEvent.dragStart(view.getByTitle("拖动调整结束时间"));
  fireEvent.drop(cells[11]);
  expect(update.mock.lastCall?.[1]).toMatchObject({ type: "resize", event: { end: new Date("2026-06-09T11:30").toISOString(), start: event.start } });
  fireEvent.dragStart(view.getByTitle("拖动调整开始时间"));
  fireEvent.drop(cells[10]);
  expect(update.mock.lastCall?.[1].event.start).toBe(new Date("2026-06-09T08:30").toISOString());
  fireEvent.dragStart(view.getByRole("button", { name: "Pickup" }));
  view.rerender(<Scheduler {...props} value={[{ ...event, title: "External" }]} />);
  fireEvent.drop(cells[12]);
  expect(update).toHaveBeenCalledTimes(2);
});

it("moves month events by calendar date, preserving timed duration, all-day span and assignments", () => {
  const update = vi.fn();
  const overnight = { ...event, start: "2026-06-09T22:30", end: "2026-06-10T01:30" };
  const holiday = { id: "h", title: "Off", start: "2026-06-08", end: "2026-06-10", allDay: true };
  const view = render(<Scheduler defaultMode="month" defaultDate="2026-06-09" value={[overnight, holiday]} onChange={update} />);
  const cell = (day: string) => view.container.querySelector('[data-scheduler-date="' + new Date(day + "T00:00").toISOString() + '"]')!;
  fireEvent.dragStart(within(cell("2026-06-09") as HTMLElement).getByRole("button", { name: /Pickup/ }));
  fireEvent.drop(cell("2026-06-15"));
  expect(update.mock.lastCall?.[1]).toMatchObject({ type: "move", event: { start: new Date("2026-06-15T22:30").toISOString(),
    end: new Date("2026-06-16T01:30").toISOString(), resourceIds: ["dock"] } });
  fireEvent.dragStart(within(cell("2026-06-08") as HTMLElement).getByRole("button", { name: /Off/ }));
  fireEvent.drop(cell("2026-06-18"));
  expect(update.mock.lastCall?.[1].event).toMatchObject({ start: "2026-06-18", end: "2026-06-20", allDay: true });
  fireEvent.dragStart(within(cell("2026-06-09") as HTMLElement).getByRole("button", { name: /Pickup/ }));
  view.rerender(<Scheduler defaultMode="month" defaultDate="2026-06-09" value={[{ ...overnight, title: "External" }]} onChange={update} />);
  fireEvent.drop(cell("2026-06-17"));
  expect(update).toHaveBeenCalledTimes(2);
});

it("moves between resource columns and all-day slots, retaining assignment details and enforcing dimension boundaries", () => {
  const change = vi.fn();
  const view = render(<Scheduler defaultMode="resource-day" defaultDate="2026-06-09" defaultValue={[{ ...event, resourceIds: ["dock", "east"],
    resourceDetails: { dock: { role: "Host" } } }]} resources={directory} onChange={change} snapDuration={15} />);
  const cell = (id: string, allDay: boolean) => view.container.querySelector<HTMLElement>(
    '[data-scheduler-resource="' + id + '"][data-scheduler-all-day="' + allDay + '"]')!;
  const card = () => view.getAllByRole("button", { name: /Pickup/ }).find(el => el.closest(".c-scheduler__event"))!;
  fireEvent.dragStart(card());
  fireEvent.drop(cell("west", true));
  expect(change).not.toHaveBeenCalled();
  fireEvent.dragStart(card());
  fireEvent.drop(cell("office", true));
  expect(change.mock.lastCall?.[1]).toMatchObject({ type: "move", event: { allDay: true, start: "2026-06-09", end: "2026-06-10",
    resourceIds: ["east", "office"], resourceDetails: { office: { role: "Host" } } } });
  fireEvent.dragStart(within(cell("office", true)).getByRole("button", { name: "Pickup" }));
  fireEvent.drop(cell("dock", false));
  expect(change.mock.lastCall?.[1].event).toMatchObject({ allDay: false, start: new Date("2026-06-09T08:00").toISOString(),
    end: new Date("2026-06-09T08:15").toISOString(), resourceDetails: { dock: { role: "Host" } } });
});

it("resizes a week shift by the configured snap interval and suppresses handles on readonly events", () => {
  const change = vi.fn();
  const props = { defaultDate: "2026-06-09", defaultMode: "week", value: [event], onChange: change, snapDuration: 15 } as const;
  const view = render(<Scheduler {...props} />);
  const target = view.container.querySelector('[data-scheduler-date="' + new Date("2026-06-09T10:00").toISOString() + '"]')!;
  fireEvent.dragStart(view.getByTitle("拖动调整结束时间"));
  fireEvent.drop(target);
  expect(change.mock.lastCall?.[1]).toMatchObject({ type: "resize", event: { start: event.start, end: new Date("2026-06-09T10:15").toISOString() } });
  view.rerender(<Scheduler {...props} value={[{ ...event, readonly: true }]} />);
  expect(view.queryByTitle("拖动调整结束时间")).toBeNull();
});

it("windows a large timeline, synchronizes its heading, and preserves a resource when preceding rows disappear", () => {
  const resources = Array.from({ length: 200 }, (_, index) => ({ id: "r"+index, label: "Room "+index }));
  const props = { defaultMode: "resource-timeline", defaultDate: "2026-06-09", virtualListProps: { height: 120, estimatedSize: 40, buffer: 2 } } as const;
  const view = render(<Scheduler {...props} resources={resources} />);
  const rows = view.container.querySelector<HTMLElement>(".c-scheduler__virtual-rows")!;
  const heading = view.container.querySelector<HTMLElement>(".c-scheduler__virtual-heading")!;
  expect(rows.querySelectorAll("[data-scheduler-entry]").length).toBeLessThan(12);
  rows.scrollTop = 2007; rows.scrollLeft = 220;
  fireEvent.scroll(rows);
  expect(heading.scrollLeft).toBe(220);
  expect(rows.querySelector('[data-scheduler-entry="resource:r50"]')).toBeTruthy();
  view.rerender(<Scheduler {...props} resources={resources.slice(10)} />);
  expect(rows.scrollTop).toBe(1607);
  expect(rows.querySelector('[data-scheduler-entry="resource:r50"]')).toBeTruthy();
  view.rerender(<Scheduler {...props} resources={resources} virtualListProps={undefined} />);
  expect(view.container.querySelectorAll(".c-scheduler__timeline-row").length).toBe(200);
});

it("retains the top resource and the horizontal heading offset when rows are inserted before it", () => {
  const resources = Array.from({ length: 40 }, (_, index) => ({ id: "r" + index, label: "Room " + index }));
  const extra = Array.from({ length: 8 }, (_, index) => ({ id: "extra" + index, label: "Extra room " + index }));
  const draw = (items: typeof resources) => <Scheduler defaultMode="resource-timeline" defaultDate="2026-06-09"
    virtualListProps={{ height: 120, estimatedSize: 40, buffer: 1 }} resources={items} />;
  const view = render(draw(resources));
  const viewport = view.container.querySelector<HTMLElement>(".c-scheduler__virtual-rows")!;
  const heading = view.container.querySelector<HTMLElement>(".c-scheduler__virtual-heading")!;
  expect(viewport.scrollTop).toBe(0);
  viewport.scrollLeft = 180;
  fireEvent.scroll(viewport);
  view.rerender(draw([...extra, ...resources]));
  expect(viewport.scrollTop).toBe(320);
  expect(viewport.querySelector('[data-scheduler-entry="resource:r0"]')).toBeTruthy();
  expect(viewport.scrollLeft).toBe(180);
  expect(heading.scrollLeft).toBe(180);
  view.rerender(draw(resources));
  expect(viewport.scrollTop).toBe(0);
});

it("supports controlled zoom, bounds and reset, and groups date headings across month boundaries", () => {
  const zoomChange = vi.fn();
  const props = { defaultMode: "resource-timeline", defaultDate: "2026-06-30", resources, onZoomChange: zoomChange } as const;
  const view = render(<Scheduler {...props} zoom={1} />);
  const increase = () => view.getByRole("button", { name: "放大时间线" }) as HTMLButtonElement;
  const decrease = () => view.getByRole("button", { name: "缩小时间线" }) as HTMLButtonElement;
  fireEvent.click(increase());
  expect(zoomChange).toHaveBeenCalledWith(2);
  expect(view.getByText("100%")).toBeTruthy();
  const headings = view.container.querySelectorAll(".c-scheduler__timeline-heading");
  expect([...headings[0].querySelectorAll("span")].slice(1).map(el => el.style.gridColumn)).toEqual(["span 2", "span 5"]);
  view.rerender(<Scheduler {...props} zoom={100} showDateHeader={false} />);
  expect(increase().disabled).toBe(true);
  expect(view.container.querySelectorAll(".c-scheduler__timeline-heading")).toHaveLength(1);
  view.rerender(<Scheduler {...props} zoom={0} />);
  expect(decrease().disabled).toBe(true);
  view.rerender(<Scheduler {...props} zoom={NaN} />);
  expect(view.getByText("100%")).toBeTruthy();
  view.rerender(<Scheduler key="local" {...props} defaultZoom={2} />);
  fireEvent.click(decrease());
  expect(view.getByText("100%")).toBeTruthy();
});

it("renders an external preview in calendar views without publishing, selecting or recording it", () => {
  const change = vi.fn(), click = vi.fn();
  const props = { defaultDate: "2026-06-09", resources: directory, history: true, onChange: change, onEventClick: click,
    previewEvent: { ...event, title: "  Proposal  " }, value: [] } as const;
  const view = render(<Scheduler {...props} mode="week" />);
  for (const mode of ["week", "resource-day", "resource-timeline", "month"] as const) {
    view.rerender(<Scheduler {...props} mode={mode} />);
    const ghosts = view.container.querySelectorAll(".c-scheduler__drag-preview");
    expect(ghosts).toHaveLength(1);
    expect(ghosts[0].textContent).toContain("Proposal");
    expect(ghosts[0].textContent).toContain("08:00 – 09:00");
    expect(ghosts[0].getAttribute("aria-hidden")).toBe("true");
    expect(ghosts[0].hasAttribute("inert")).toBe(true);
    expect(view.queryByRole("button", { name: /Proposal/ })).toBeNull();
  }
  view.rerender(<Scheduler {...props} mode="agenda" />);
  expect(view.container.querySelector(".c-scheduler__drag-preview")).toBeNull();
  view.rerender(<Scheduler {...props} mode="month" previewEvent={undefined} />);
  expect(view.container.querySelector(".c-scheduler__drag-preview")).toBeNull();
  expect(change).not.toHaveBeenCalled();
  expect(click).not.toHaveBeenCalled();
  expect((view.getByRole("button", { name: "撤销" }) as HTMLButtonElement).disabled).toBe(true);
});

it("gives a new editor draft priority over an external preview and restores it on cancel", () => {
  const view = render(<Scheduler defaultDate="2026-06-09" defaultMode="month" previewEvent={{ ...event, title: "External" }} />);
  const ghost = () => view.container.querySelector(".c-scheduler__drag-preview")!;
  expect(ghost().textContent).toContain("External");
  fireEvent.click(view.container.querySelector(".c-scheduler__month-date")!);
  expect(ghost().textContent).toContain("新日程");
  fireEvent.click(within(view.getByRole("dialog")).getAllByRole("button", {name:"取消"}).at(-1)!);
  expect(ghost().textContent).toContain("External");
});

it("copies reusable templates into real grouped resources only after saving the draft", () => {
  const change = vi.fn(), click = vi.fn();
  const template = { title: "Inspection", duration: 45, resourceIds: ["legacy"], metadata: { category: "audit" }, backgroundPattern: "dots" } as const;
  const view = render(<Scheduler defaultDate="2026-06-09" defaultMode="resource-timeline" defaultScale="day"
    resources={directory} resourceDimensions={dimensions} resourceGroupDimensions={["room","team"]} onChange={(val) => change(val)} onCellClick={click}
    renderSidebarExtra={({ startDrag, cancelDrag, disabled }) => <button disabled={disabled} draggable
      onDragStart={event => startDrag({...template, resourceIds: [...template.resourceIds]}, event)} onDragEnd={cancelDrag}>Template</button>} />);
  const add = () => {
    fireEvent.dragStart(view.getByRole("button", {name:"Template"}));
    fireEvent.drop(view.getAllByRole("button", {name:/Office \/ West/})[1]);
  };
  add();
  expect(change).not.toHaveBeenCalled();
  fireEvent.click(within(view.getByRole("dialog")).getByRole("button", {name:"保存"}));
  const saved = change.mock.lastCall?.[0][0];
  expect(saved).toMatchObject({title:"Inspection",metadata:{category:"audit"},backgroundPattern:"dots",resourceIds:["office","west"]});
  expect(new Date(saved.start).getHours()).toBe(8);
  expect(+new Date(saved.end)-+new Date(saved.start)).toBe(45*60000);
  add();
  fireEvent.click(within(view.getByRole("dialog")).getByRole("button", {name:"保存"}));
  expect(new Set(change.mock.lastCall?.[0].map((item: SchedulerEvent)=>item.id)).size).toBe(2);
  expect(click).not.toHaveBeenCalled();
});

it("reports an all-day template drop to the external editor and ignores canceled drags", () => {
  const request = vi.fn();
  const view = render(<Scheduler defaultDate="2026-06-09" defaultMode="month" editable={false} onEditorRequest={request}
    renderSidebar={({startDrag,cancelDrag})=><button onDragStart={event=>startDrag({title:"Holiday",resourceIds:["team"]},event)}
      onDragEnd={cancelDrag}>Template</button>} />);
  const source = view.getByRole("button",{name:"Template"}), target = view.container.querySelector(".c-scheduler__month-cell")!;
  fireEvent.dragStart(source); fireEvent.dragEnd(source); fireEvent.drop(target);
  expect(request).not.toHaveBeenCalled();
  fireEvent.dragStart(source); fireEvent.drop(target);
  expect(request.mock.lastCall?.[0]).toMatchObject({source:"drop",action:"create",event:{title:"Holiday",allDay:true,resourceIds:["team"]}});
});

it("shares controlled navigation and creation guards with replacement toolbars", () => {
  const change = vi.fn(), request = vi.fn(), extra = vi.fn();
  const props: SchedulerProps = {
    date: "2026-01-31", mode: "month", editable: false, onDateChange: change, onEditorRequest: request,
    renderToolbarExtra: extra,
    renderToolbar: ({ date, mode, navigate, create }) => <>
      <span>{mode} {schedulerDateKey(date)}</span>
      <button onClick={() => navigate(1)}>Forward</button><button onClick={create}>Add shift</button>
    </>,
  };
  const view = render(<Scheduler {...props} />);
  expect(extra).not.toHaveBeenCalled();
  fireEvent.click(view.getByText("Forward"));
  expect(schedulerDateKey(change.mock.calls[0][0])).toBe("2026-02-28");
  expect(view.getByText("month 2026-01-31")).toBeTruthy();
  fireEvent.click(view.getByText("Add shift"));
  expect(request.mock.calls[0][0]).toMatchObject({ action: "create", source: "toolbar" });
  view.rerender(<Scheduler {...props} readOnly />);
  fireEvent.click(view.getByText("Forward"));
  fireEvent.click(view.getByText("Add shift"));
  view.rerender(<Scheduler {...props} disabled />);
  fireEvent.click(view.getByText("Forward"));
  fireEvent.click(view.getByText("Add shift"));
  expect(change).toHaveBeenCalledTimes(2);
  expect(request).toHaveBeenCalledTimes(1);
  view.rerender(<Scheduler {...props} renderToolbar={undefined} renderToolbarExtra={({ mode }) => <span>Current {mode}</span>} />);
  expect(view.getByRole("combobox")).toBeTruthy();
  expect(view.getByText("Current month")).toBeTruthy();
});

it("validates custom editor drafts, exposes errors, and guards operations during persistence", async () => {
  const changed = vi.fn();
  let release!: (ok: boolean) => void;
  const view = render(<Scheduler defaultDate="2026-06-09" defaultMode="agenda" defaultValue={[event]}
    beforeChange={() => new Promise<boolean>(resolve => { release = resolve; })} onChange={(val) => changed(val)}
    renderEditor={({ action, event: draft, error, errorMessage, pending, save, remove, duplicate, close }) => <>
      <span>{action} {draft.title}</span><output>{pending ? "saving" : error && error.code + " " + errorMessage}</output>
      <button onClick={() => save({ ...draft, id: "replacement" })}>Wrong ID</button>
      <button onClick={() => save({ ...draft, title: " Revised " })}>Apply</button>
      <button onClick={remove}>Delete draft</button><button onClick={duplicate}>Copy draft</button><button onClick={close}>Dismiss draft</button>
    </>} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  fireEvent.click(view.getByText("Wrong ID"));
  expect(view.getByText(/^invalid-event .+/)).toBeTruthy();
  fireEvent.click(view.getByText("Apply"));
  expect(view.getByText("saving")).toBeTruthy();
  for (const label of ["Delete draft", "Copy draft", "Dismiss draft"]) fireEvent.click(view.getByText(label));
  expect(view.getByText("edit Pickup")).toBeTruthy();
  await act(async () => release(true));
  expect(changed).toHaveBeenCalledWith([{ ...event, title: "Revised" }]);
  expect(view.queryByText("edit Pickup")).toBeNull();
});

it("keeps retained commands locked until a pending save settles", async () => {
  let release!: (allowed: boolean) => void;
  let controls!: SchedulerEditorSlotProps;
  const view = render(<Scheduler defaultDate="2026-06-09" defaultMode="agenda" defaultValue={[event]}
    beforeChange={() => new Promise<boolean>(resolve => { release = resolve; })}
    renderEditor={current => { controls = current; return <output>{current.pending ? "Saving shift" : "Edit shift"}</output>; }} />);
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  const previous = controls;
  act(() => previous.save({...previous.event, title:"Updated"}));
  act(() => { previous.close(); previous.remove(); previous.duplicate(); });
  expect(view.getByText("Saving shift")).toBeTruthy();
  await act(async () => release(false));
  expect(view.getByText("Edit shift")).toBeTruthy();
  act(() => previous.close());
  expect(view.queryByText("Edit shift")).toBeNull();
});

it("ignores retained editor actions after reopening the same event", () => {
  const changed = vi.fn();
  let controls!: SchedulerEditorSlotProps;
  const view = render(<Scheduler defaultDate="2026-06-09" defaultMode="agenda" defaultValue={[event]}
    onChange={(val) => changed(val)} renderEditor={current => {
      controls = current;
      return <button onClick={current.close}>Dismiss this editor</button>;
    }} />);
  const open = () => fireEvent.click(view.getByRole("button", {name:/Pickup/}));
  open();
  const previous = controls;
  fireEvent.click(view.getByText("Dismiss this editor"));
  open();
  act(() => { previous.remove(); previous.duplicate(); previous.save(); previous.close(); });
  expect(changed).not.toHaveBeenCalled();
  expect(view.getByText("Dismiss this editor")).toBeTruthy();
  fireEvent.click(view.getByText("Dismiss this editor"));
  expect(view.queryByText("Dismiss this editor")).toBeNull();
});

it("starts a fresh draft when another request opens the same event before the editor closes", async () => {
  const changed = vi.fn();
  let controls!: SchedulerEditorSlotProps;
  const panel = (item: SchedulerEvent) => <Scheduler defaultDate="2026-06-09" defaultMode="agenda" value={[item]}
    onChange={(val) => changed(val)} renderEditor={current => {
      controls = current;
      return <output>{current.event.title}</output>;
    }} />;
  const view = render(panel(event));
  fireEvent.click(view.getByRole("button", { name: /Pickup/ }));
  const previous = controls;
  const latest = { ...event, title: "Updated pickup", description: "Updated by another user" };
  view.rerender(panel(latest));
  expect(controls.event.title).toBe(event.title);
  const trigger = view.getByRole("button", { name: /Updated pickup/ });
  act(() => {
    previous.close();
    fireEvent.click(trigger);
    previous.save();
    previous.close();
    previous.duplicate();
  });
  expect(controls.event).toMatchObject(latest);
  act(() => { previous.close(); previous.save(); });
  expect(changed).not.toHaveBeenCalled();
  await act(async () => controls.save({ ...controls.event, title: "Confirmed pickup" }));
  expect(changed).toHaveBeenCalledExactlyOnceWith([{ ...latest, title: "Confirmed pickup" }]);
});

it("applies configured defaults, time-grid layout and the initial scroll only once", () => {
  expect(schedulerProps.step.validator(7)).toBe(false);
  expect(schedulerProps.defaultValue.default()).not.toBe(schedulerProps.defaultValue.default());
  Scheduler.setPropsDefaults({resourceLabel: "Equipment", defaultMode: "day"});
  try {
    const props: SchedulerProps = { resources, defaultDate: "2026-06-09", initialScrollMinute: 540,
      value: [event, {...event, id: "b", title: "Packing"}], eventLayout: () => ({left: 0.1, width: 0.7}) };
    const view = render(<Scheduler {...props}/>);
    expect(view.getByText("Equipment")).toBeTruthy();
    const main = view.getByRole("main");
    expect(main.scrollTop).toBe(72);
    const cards = () => main.querySelectorAll<HTMLElement>(".c-scheduler__positioned-event");
    expect(cards()).toHaveLength(2);
    expect(cards()[0].style.width).toBe("70%");
    main.scrollTop = 19;
    view.rerender(<Scheduler {...props} initialScrollMinute={600} overlapEventLimit={1}/>);
    expect(main.scrollTop).toBe(19);
    expect(cards()).toHaveLength(1);
  } finally {
    Scheduler.setPropsDefaults({resourceLabel: undefined, defaultMode: undefined});
  }
});

it("refreshes the current-time indicator only in the time grid and releases its timer", () => {
  vi.useFakeTimers();
  try {
    vi.setSystemTime(new Date(2026, 5, 9, 10, 0));
    const view = render(<Scheduler showNowIndicator mode="day"/>);
    const marker = () => view.container.querySelector<HTMLElement>(".c-scheduler__now-indicator");
    expect(marker()?.getAttribute("aria-label")).toContain("10:00");
    act(() => vi.advanceTimersByTime(60_000));
    expect(marker()?.getAttribute("aria-label")).toContain("10:01");
    view.rerender(<Scheduler showNowIndicator mode="agenda"/>);
    expect(marker()).toBeNull();
    view.unmount();
    expect(vi.getTimerCount()).toBe(0);
  } finally {
    vi.useRealTimers();
  }
});

it("stops the clock when the current-time marker is disabled and refreshes it after tab return", () => {
  vi.useFakeTimers({ toFake: ["Date", "setInterval", "clearInterval"] });
  let hidden = false;
  const visibility = vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
  try {
    vi.setSystemTime(new Date(2026, 5, 9, 10, 0));
    const view = render(<Scheduler date="2026-06-09" mode="day" />);
    const marker = () => view.container.querySelector<HTMLElement>(".c-scheduler__now-indicator");
    expect(view.container.querySelector("[aria-current=date]")).toBeTruthy();
    expect(marker()).toBeNull();
    expect(vi.getTimerCount()).toBe(0);
    view.rerender(<Scheduler date="2026-06-09" mode="day" showNowIndicator />);
    expect(vi.getTimerCount()).toBe(1);
    hidden = true;
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    expect(vi.getTimerCount()).toBe(0);
    vi.setSystemTime(new Date(2026, 5, 9, 11, 5));
    hidden = false;
    act(() => document.dispatchEvent(new Event("visibilitychange")));
    expect(marker()?.getAttribute("aria-label")).toContain("11:05");
    expect(vi.getTimerCount()).toBe(1);
    view.rerender(<Scheduler date="2026-06-09" mode="day" />);
    expect(marker()).toBeNull();
    expect(vi.getTimerCount()).toBe(0);
  } finally {
    visibility.mockRestore();
    vi.useRealTimers();
  }
});
