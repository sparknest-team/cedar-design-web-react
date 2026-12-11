import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Select, type SelectOptionsLoader } from "../index";

afterEach(cleanup);

it.each([false, true])("clears a popup query separately from selection (multiple=%s)", multiple => {
  const onChange = vi.fn(), onClear = vi.fn();
  render(<Select editMode="click" open filterable clearable={false} multiple={multiple}
    value={multiple ? ["North"] : "North"} options={["North", "South"]}
    onChange={onChange} onClear={onClear} aria-label="Routes" />);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  fireEvent.change(input, {target: {value: "South"}});
  expect(screen.queryByRole("option", {name: "North"})).toBeNull();
  fireEvent.click(screen.getByRole("button", {name: "清空搜索"}));
  expect(input.value).toBe("");
  expect(document.activeElement).toBe(input);
  expect(screen.getByRole("option", {name: "North"}).getAttribute("aria-selected")).toBe("true");
  expect(onChange).not.toHaveBeenCalled();
  expect(onClear).not.toHaveBeenCalled();
});

it("replaces a queued remote popup search with an empty query", async () => {
  vi.useFakeTimers();
  try {
    const options = vi.fn<SelectOptionsLoader>(async () => ["North", "South"]);
    const onSearch = vi.fn();
    render(<Select editMode="click" open filterable options={options} searchDelay={50} onSearch={onSearch} />);
    await act(async () => {});
    fireEvent.change(screen.getByRole("combobox"), {target: {value: "South"}});
    fireEvent.click(screen.getByRole("button", {name: "清空搜索"}));
    await act(async () => { await vi.advanceTimersByTimeAsync(100); });
    expect(options.mock.calls.map(([query]) => query)).toEqual(["", ""]);
    expect(onSearch).toHaveBeenCalledExactlyOnceWith("");
  } finally { vi.useRealTimers(); }
});

it("ignores search clear during composition and allows it after composition ends", () => {
  const inputValueChange = vi.fn();
  render(<Select editMode="click" open filterable defaultInputValue="Harbor"
    options={["Harbor", "南港"]} onInputValueChange={inputValueChange} />);
  const input = screen.getByRole<HTMLInputElement>("combobox");
  const clear = screen.getByRole("button", {name: "清空搜索"});
  fireEvent.compositionStart(input);
  fireEvent.change(input, {target: {value: "南"}});
  fireEvent.click(clear);
  expect(input.value).toBe("南");
  expect(inputValueChange).not.toHaveBeenCalled();

  fireEvent.compositionEnd(input, {data: "南港", target: {value: "南港"}});
  fireEvent.click(screen.getByRole("button", {name: "清空搜索"}));
  expect(input.value).toBe("");
  expect(inputValueChange.mock.calls.map(([query]) => query)).toEqual(["南港", ""]);
});

it("drops queued popup searches when a controlled open fieldset is disabled", async () => {
  vi.useFakeTimers();
  try {
    const load = vi.fn<SelectOptionsLoader>(async () => ["North", "South"]);
    const search = vi.fn();
    const draw = (disabled: boolean) => <fieldset disabled={disabled}>
      <Select editMode="click" open filterable options={load}
        searchDelay={50} onSearch={search} aria-label="Routes" />
    </fieldset>;
    const view = render(draw(false));
    await act(async () => {});
    const baseline = load.mock.calls.length;
    const input = screen.getByRole("combobox");
    fireEvent.change(input, {target: {value: "North"}});
    view.rerender(draw(true));
    await act(async () => { await vi.advanceTimersByTimeAsync(100); });
    expect(search).not.toHaveBeenCalled();
    expect(load).toHaveBeenCalledTimes(baseline);

    view.rerender(draw(false));
    await act(async () => {});
    fireEvent.change(screen.getByRole("combobox"), {target: {value: "South"}});
    await act(async () => { await vi.advanceTimersByTimeAsync(100); });
    expect(search).toHaveBeenCalledExactlyOnceWith("South");
    expect(load.mock.calls.filter(([query]) => query !== "").map(([query]) => query)).toEqual(["South"]);
  } finally {
    vi.useRealTimers();
  }
});

it("pauses a popup loader while its fieldset is disabled and aborts an in-flight request", async () => {
  const load = vi.fn<SelectOptionsLoader>(() => new Promise(() => {}));
  const draw = (disabled: boolean) => <fieldset disabled={disabled}>
    <Select editMode="click" open options={load} aria-label="Routes" />
  </fieldset>;
  const view = render(draw(true));
  expect(load).not.toHaveBeenCalled();

  view.rerender(draw(false));
  await act(async () => {});
  expect(load).toHaveBeenCalledTimes(1);
  const {signal} = load.mock.calls[0]![1];
  expect(signal.aborted).toBe(false);
  view.rerender(draw(true));
  await act(async () => {});
  expect(signal.aborted).toBe(true);
  expect(load).toHaveBeenCalledTimes(1);
});

it("uses the cleared draft for subsequent popup choices and enforces the limit", async () => {
  const change = vi.fn();
  const exceeded = vi.fn();
  const cleared = vi.fn();
  const options = [
    { value: "one", label: "First" },
    { value: "two", label: "Second" },
    { value: "three", label: "Third" },
    { value: "locked", label: "Locked", disabled: true },
  ];
  render(<Select editMode="click" defaultOpen multiple clearable limit={2}
    defaultValue={["one", "locked"]} options={options} aria-label="Routes"
    onClear={cleared} onChange={change} onExceedLimit={exceeded} />);
  const panel = within(screen.getByRole("dialog", { name: "Routes" }));
  const clear = panel.getByRole("button", { name: /清空|清除|clear/i });
  const second = panel.getByRole("option", { name: "Second" });
  const third = panel.getByRole("option", { name: "Third" });
  const confirm = panel.getByRole("button", { name: /确定|确认|confirm/i });

  await act(async () => {
    fireEvent.click(clear);
    fireEvent.click(second);
    fireEvent.click(third);
    expect(change).not.toHaveBeenCalled();
    fireEvent.click(confirm);
  });

  expect(cleared).toHaveBeenCalledExactlyOnceWith(expect.any(Event));
  expect(exceeded).toHaveBeenCalledExactlyOnceWith("three", expect.any(Event));
  expect(change).toHaveBeenCalledExactlyOnceWith(["locked", "two"], expect.any(Event));
});
