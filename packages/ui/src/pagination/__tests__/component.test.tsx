import { ConfigProvider } from "../../config-provider";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import Pagination from "../index";
afterEach(cleanup);
it("keeps the unsubmitted jumper text while the full layout has no jumper", () => {
  const changes: number[] = [];
  const pager = (simple: boolean, page = 4) => <Pagination
    total={125} modelValue={page} responsive={false} simple={simple}
    onChange={value => changes.push(value)}
  />;
  const view = render(pager(true));
  const input = screen.getByRole<HTMLInputElement>("textbox");
  input.focus();
  fireEvent.change(input, { target: { value: "08" } });

  view.rerender(pager(false));
  expect(screen.queryByRole("textbox")).toBeNull();
  view.rerender(pager(true));
  const restored = screen.getByRole<HTMLInputElement>("textbox");
  expect(restored.value).toBe("08");
  expect(changes).toEqual([]);
  fireEvent.keyDown(restored, { key: "Enter" });
  expect(changes).toEqual([8]);
  expect(restored.value).toBe("4");

  fireEvent.change(restored, { target: { value: "09" } });
  view.rerender(pager(false));
  view.rerender(pager(false, 7));
  view.rerender(pager(true));
  expect(screen.getByRole<HTMLInputElement>("textbox").value).toBe("4");
});

it("keeps the focused draft during mode changes and submits in the new layout", () => {
  const view = render(<Pagination total={125} showJumper showPageSize />);
  const input = screen.getByRole<HTMLInputElement>("textbox");
  input.focus();
  fireEvent.change(input, { target: { value: "08" } });
  input.setSelectionRange(1, 2);
  view.rerender(<Pagination total={125} showJumper showPageSize simple />);
  expect(screen.getByRole("textbox")).toBe(input);
  expect(input.value).toBe("08");
  expect(document.activeElement).toBe(input);
  expect([input.selectionStart, input.selectionEnd]).toEqual([1, 2]);
  fireEvent.keyDown(input, { key: "Enter" });
  view.rerender(<Pagination total={125} showJumper showPageSize />);
  expect(screen.getByRole("button", { current: "page" }).textContent).toBe("8");
});

it("keeps the first visible record in range after changing the configured page size", ({onTestFinished}) => {
  Pagination.setPropsDefaults({defaultValue: 3, defaultPageSize: 20, showPageSize: true, responsive: false});
  onTestFinished(() => Pagination.setPropsDefaults({
    defaultValue: undefined, defaultPageSize: undefined, showPageSize: undefined, responsive: undefined,
  }));
  const events: string[] = [];
  render(<Pagination total={200} pageSizeOptions={[10,20,50]}
    onModelValueChange={page => events.push("model-"+page)} onChange={page => events.push("page-"+page)}
    onPageSizeUpdate={size => events.push("size-model-"+size)} onPageSizeChange={size => events.push("size-"+size)}/>);
  const current = () => screen.getByRole("button", {current:"page"}).textContent;
  expect(current()).toBe("3");
  const options = screen.getByRole("combobox");
  fireEvent.keyDown(options, {key:"ArrowDown"});
  fireEvent.keyDown(options, {key:"End"});
  fireEvent.keyDown(options, {key:"Enter"});
  expect(current()).toBe("1");
  expect(events).toEqual(["size-model-50", "size-50", "model-1", "page-1"]);
  fireEvent.click(screen.getByRole("button", {name:"下一页"}));
  expect(current()).toBe("2");
  expect(events).toEqual(["size-model-50", "size-50", "model-1", "page-1", "model-2", "page-2"]);
});

it("updates pagination controls and open page-size options when the provider prefix changes", () => {
  const pager = (prefixCls: string) => <ConfigProvider prefixCls={prefixCls}>
    <Pagination total={300} elevation={Infinity} showPageSize showJumper />
  </ConfigProvider>;
  const view = render(pager("desk"));
  fireEvent.keyDown(screen.getByRole("combobox"), { key: "ArrowDown" });
  for (const prefixCls of ["desk", "office"]) {
    view.rerender(pager(prefixCls));
    expect(screen.getByRole("navigation").classList.contains(prefixCls+"-pagination")).toBe(true);
    expect(screen.getByRole("listbox").classList.contains(prefixCls+"-pagination__size-list")).toBe(true);
    expect(screen.getByRole("textbox").closest("."+prefixCls+"-pagination__jumper")).toBeTruthy();
    for (const button of screen.getByRole("list").querySelectorAll("button")) {
      expect(button.classList.contains(prefixCls+"-pagination__item")).toBe(true);
      expect(button.classList.contains(prefixCls+"-elevation--2")).toBe(true);
    }
  }
});
