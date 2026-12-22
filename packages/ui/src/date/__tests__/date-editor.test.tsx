import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
  waitFor,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import DateField from "../index";
import DateRange from "../../date-range";
import TreeSelect from "../../tree-select";
afterEach(cleanup);

it.each([false, true])("keeps a staged date locked when the endpoint changes before approval (pending=%s)", async pending => {
  const original = ["2026-10-19", "2026-10-22"];
  const next = ["2026-10-20", original[1]];
  let approve: (allowed: boolean) => void = () => {};
  const guard = vi.fn(() => new Promise<boolean>(resolve => { approve = resolve; }));
  const change = vi.fn(), select = vi.fn();
  const field = (locked: boolean) => <DateRange defaultOpen editMode="click" popupContainer={false}
    defaultValue={original} rangeGrouping="endpoint" disabled={[locked, false]}
    beforeCommit={guard} onChange={change} onSelect={select} />;
  const view = render(field(false));
  const dialog = within(screen.getByRole("dialog"));
  fireEvent.click(dialog.getByRole("button", { name: next[0] }));
  expect(select.mock.lastCall?.[0]).toEqual(next);
  const confirm = dialog.getByRole("button", { name: "确定" }) as HTMLButtonElement;
  if (pending) fireEvent.click(confirm);
  expect(guard).toHaveBeenCalledTimes(pending ? 1 : 0);
  view.rerender(field(true));
  if (pending) await act(async () => approve(true));
  expect(confirm.disabled).toBe(true);
  fireEvent.keyDown(screen.getByRole("dialog"), { key: "Enter", ctrlKey: true });
  expect(guard).toHaveBeenCalledTimes(pending ? 1 : 0);
  expect(change).not.toHaveBeenCalled();
  expect(screen.getByRole("dialog")).toBeTruthy();

  view.rerender(field(false));
  expect(confirm.disabled).toBe(false);
  fireEvent.click(confirm);
  await act(async () => approve(true));
  expect(change.mock.calls.map(([value]) => value)).toEqual([next]);
  expect(screen.queryByRole("dialog")).toBeNull();
});
it("renders range text using the date format, a custom separator and caller-defined empty state", () => {
  const { rerender } = render(
    <DateRange
      readPretty
      format="DD/MM/YYYY"
      value={["2026-12-10", "2026-12-15"]}
      separator=" to "
    />,
  );
  expect(screen.getByText("10/12/2026 to 15/12/2026")).toBeTruthy();
  expect(screen.queryByRole("combobox")).toBeNull();
  rerender(
    <DateField
      readPretty
      value={0}
      emptyValues={[0]}
      emptyText="Not booked"
      renderRead={({ text }) => <strong>{text}</strong>}
    />,
  );
  expect(screen.getByText("Not booked").tagName).toBe("STRONG");
});
it("rejects an incomplete range on keyboard save and restores the original range on cancellation", () => {
  const onChange = vi.fn(), update = vi.fn();
  render(
    <DateRange
      editMode="click"
      defaultValue={["2026-12-10", "2026-12-15"]}
      onValueChange={update}
      onChange={onChange}
    />,
  );
  const trigger = screen.getByRole("button", { name: "开始日期" });
  fireEvent.click(trigger);
  const dialog = screen.getByRole("dialog");
  fireEvent.click(
    within(dialog).getAllByRole("button", { name: "2026-12-12" })[0]!,
  );
  expect(
    (within(dialog).getByText("确定").closest("button") as HTMLButtonElement)
      .disabled,
  ).toBe(true);
  fireEvent.keyDown(dialog, { key: "Enter", ctrlKey: true });
  expect(screen.getByRole("dialog")).toBeTruthy();
  fireEvent.keyDown(dialog, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(trigger);
  expect(onChange).not.toHaveBeenCalled();
  expect(update).not.toHaveBeenCalled();
});
it("keeps the draft after an asynchronous rejection and publishes it once on retry", async () => {
  const beforeCommit = vi
    .fn()
    .mockResolvedValueOnce(false)
    .mockResolvedValueOnce(true);
  const onChange = vi.fn();
  render(
    <DateField
      editMode="dblclick"
      defaultValue="2026-12-10"
      beforeCommit={beforeCommit}
      onChange={onChange}
    />,
  );
  const ref = screen.getByText("2026-12-10");
  fireEvent.click(ref);
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.doubleClick(ref);
  const dialog = screen.getByRole("dialog");
  fireEvent.click(within(dialog).getByRole("button", { name: "2026-12-15" }));
  const save = within(dialog).getByRole("button", { name: "确定" });
  fireEvent.click(save);
  await waitFor(() => expect((save as HTMLButtonElement).disabled).toBe(false));
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.click(save);
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(beforeCommit.mock.calls[0]?.[0]).toEqual({
    value: "2026-12-15",
    previousValue: "2026-12-10",
  });
  expect(onChange.mock.calls[0]?.[0]).toBe("2026-12-15");
  expect(onChange).toHaveBeenCalledTimes(1);
});

it("preserves equal Date props during an in-flight guard and aborts on an external change", async () => {
  let finish!: (ok: boolean) => void;
  const beforeCommit = vi.fn(
    (_payload: unknown, _done: unknown, _ctx: { signal: AbortSignal }) =>
      new Promise<boolean>((resolve) => {
        finish = resolve;
      }),
  );
  const props = {
    editMode: "click" as const,
    valueFormat: "Date",
    onChange: vi.fn(),
    beforeCommit,
  };
  const original = () => new Date(2026, 11, 10);
  const { rerender } = render(<DateField {...props} value={original()} />);
  fireEvent.click(screen.getByText("2026-12-10"));
  const dialog = screen.getByRole("dialog");
  fireEvent.click(within(dialog).getByRole("button", { name: "2026-12-15" }));
  fireEvent.click(within(dialog).getByRole("button", { name: "确定" }));
  const signal = beforeCommit.mock.calls[0]![2].signal;
  rerender(<DateField {...props} value={original()} />);
  expect(signal.aborted).toBe(false);
  rerender(<DateField {...props} value={new Date(2026, 11, 20)} />);
  expect(signal.aborted).toBe(true);
  finish(true);
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(screen.getByText("2026-12-20")).toBeTruthy();
  expect(props.onChange).not.toHaveBeenCalled();
});


it.each(["direct"] as const)("renders the public DateRange separator in %s, keeping the text fallback separate", editMode => {
  const onValueChange = vi.fn();
  const props = {
    value: ["2026-12-10", "2026-12-15"],
    valueFormat: "YYYY-MM-DD",
    format: "YYYY-MM-DD",
    separator: " through ",
    placeholder: ["Start", "End"],
    "aria-label": "Stay dates",
    editMode,
    onValueChange,
  };
  const view = render(<DateRange {...props} renderSeparator={() => <em>Custom separator</em>} />);
  expect(screen.getByText("Custom separator").tagName).toBe("EM");
  expect(screen.queryByText("through")).toBeNull();
  expect(onValueChange).not.toHaveBeenCalled();
  view.rerender(<DateRange {...props} />);
  expect(screen.getByText("through")).toBeTruthy();
  view.rerender(<DateRange {...props} readPretty renderSeparator={() => <em>Custom separator</em>} />);
  expect(screen.getByText("2026-12-10 through 2026-12-15")).toBeTruthy();
  expect(screen.queryByText("Custom separator")).toBeNull();
});

it("renders localized placeholder styling on an empty click trigger and reserves emptyText for readPretty", () => {
  const view = render(<DateField editMode="click" emptyText="Not scheduled" />);
  const placeholder = view.container.querySelector(".c-field-presentation__reference-placeholder");
  expect(placeholder?.textContent).toBe("请选择日期");
  expect(screen.queryByText("Not scheduled")).toBeNull();

  view.rerender(<DateField editMode="click" value="2026-12-10" emptyText="Not scheduled" />);
  expect(view.container.querySelector(".c-field-presentation__reference-placeholder")).toBeNull();
  expect(screen.getByText("2026-12-10")).toBeTruthy();

  const treeView = render(<TreeSelect data={[{ label: "Node", value: "node" }]} />);
  expect(treeView.container.querySelector(".c-field-decorator--size-md")).not.toBeNull();
  expect(treeView.container.querySelector(".c-field-decorator--size-undefined")).toBeNull();
});
