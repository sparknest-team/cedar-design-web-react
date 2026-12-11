import { Fragment, useEffect, useState } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, onTestFinished, expect, it, vi } from "vitest";
import { ConfigProvider } from "../../config-provider";
import OverflowList, { type OverflowListProps } from "../index";
import { visibleOverflowItems } from "../layout";

beforeEach(() => {
  vi.spyOn(HTMLElement.prototype, "getClientRects").mockImplementation(
    () => [new DOMRect(0, 0, 221, 20)] as unknown as DOMRectList,
  );
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(
    function (this: HTMLElement) {
      return this.classList.contains("c-overflow-list-overflow")
        ? Number(this.firstElementChild?.getAttribute("data-width") ?? 30)
        : parseFloat(this.style.width) || 0;
    },
  );
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
function items(widths: number[]) {
  return widths.map((width, i) => (
    <span key={i} style={{ width, marginRight: 3 }} data-item={i}>
      {i}
    </span>
  ));
}
function list(props: OverflowListProps = {}, widths = [60, 60, 60, 60]) {
  return (
    <OverflowList style={{ width: 221 }} {...props}>
      <Fragment>{items(widths)}</Fragment>
    </OverflowList>
  );
}
function visible(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll("[data-item]"),
    (el) => el.textContent,
  );
}
it("preserves margins and recalculates the collapsed end and minimum on unchanged list width", () => {
  OverflowList.setPropsDefaults({from:"start"});
  onTestFinished(() => OverflowList.setPropsDefaults({from:undefined}));
  const { container, rerender } = render(list({from:"end"}, [40, 40, 100, 100]));
  expect(visible(container)).toEqual(["0", "1"]);
  rerender(list({}, [40, 40, 100, 100]));
  expect(visible(container)).toEqual(["3"]);
  rerender(list({ min: 9 }));
  expect(visible(container)).toHaveLength(4);
  expect(container.querySelector(".c-overflow-list-overflow")).toBeNull();
});
it("restores all children and reports zero when the content box grows", () => {
  const change = vi.fn();
  const { container } = render(list({ onChange: change }));
  expect(visible(container)).toHaveLength(2);
  expect(change.mock.calls).toEqual([[2]]);
  (container.firstElementChild as HTMLElement).style.width = "320px";
  act(() => window.dispatchEvent(new Event("resize")));
  expect(visible(container)).toHaveLength(4);
  expect(change.mock.calls).toEqual([[2], [0]]);
});
it("includes exact fits and handles invalid minimums and fractional pixels", () => {
  expect(visibleOverflowItems([60.5, 60.5], 129, 8, 20, 0, "start")).toBe(2);
  expect(visibleOverflowItems([60.5, 60.5], 128, 8, 20, NaN, "end")).toBe(1);
});
it("unfolds stable child instances after a parent changes its width, including with nonfinite numeric props", () => {
  const children = items([60, 60, 60, 60]);
  const view = (width: number) => (
    <OverflowList min={NaN} margin={Infinity} style={{ width }}>
      {children}
    </OverflowList>
  );
  const { container, rerender } = render(view(220));
  expect(visible(container)).toHaveLength(2);
  rerender(view(320));
  expect(visible(container)).toHaveLength(4);
});

it("reclaims space when the indicator narrows without a container resize or replacement children", () => {
  const children = items([60, 60, 60, 60]);
  const layout = (wide: boolean) => (
    <OverflowList
      style={{ width: 221 }}
      renderOverflow={({ number }) => (
        <span data-width={wide ? 110 : 15}>{number}</span>
      )}
    >
      {children}
    </OverflowList>
  );
  const { container, rerender } = render(layout(true));
  expect(visible(container)).toEqual(["0"]);
  rerender(layout(false));
  expect(visible(container)).toEqual(["0", "1"]);
});
it("rebinds measurement after an item replaces its own root and restores items when it shrinks", async () => {
  function Changing() {
    const [wide, setWide] = useState(false);
    const Root = wide ? "section" : "article";
    return (
      <Root
        data-item=""
        style={{ width: wide ? 190 : 40 }}
        onClick={() => setWide(!wide)}
      >
        A
      </Root>
    );
  }
  const changes = vi.fn();
  const { container } = render(
    <OverflowList min={1} style={{ width: 221 }} onChange={changes}>
      <Changing />
      {items([60, 60, 60])}
    </OverflowList>,
  );
  expect(visible(container)).toEqual(["A", "0", "1"]);
  await act(async () => {
    container.querySelector("article")!.click();
  });
  expect(visible(container)).toEqual(["A"]);
  await act(async () => {
    container.querySelector("section")!.click();
  });
  expect(visible(container)).toEqual(["A", "0", "1"]);
  expect(changes.mock.calls).toEqual([[1], [3], [1]]);
});

it("keeps hidden children unmounted on unrelated owner renders while updating live listeners", () => {
  const mount = vi.fn(),
    original = vi.fn(),
    updated = vi.fn();
  function Item({ index, onClick }: { index: number; onClick: () => void }) {
    useEffect(() => {
      mount(index);
    }, [index]);
    return (
      <button style={{ width: 60 }} onClick={onClick}>
        {index}
      </button>
    );
  }
  const row = (fn: () => void) => (
    <OverflowList style={{ width: 155 }}>
      {[0, 1, 2, 3].map((i) => (
        <Item key={i} index={i} onClick={fn} />
      ))}
    </OverflowList>
  );
  const { container, rerender } = render(row(original));
  mount.mockClear();
  rerender(row(updated));
  expect(mount).not.toHaveBeenCalled();
  container.querySelector("button")!.click();
  expect(updated).toHaveBeenCalledOnce();
  expect(original).not.toHaveBeenCalled();
});
it("settles a count-dependent indicator even when revealing one more item would widen it again", () => {
  const changed = vi.fn();
  const { container } = render(
    <OverflowList
      style={{ width: 221 }}
      onChange={changed}
      renderOverflow={({ number }) => (
        <span data-width={number <= 2 ? 110 : 15}>+{number}</span>
      )}
    >
      {items([60, 60, 60, 60])}
    </OverflowList>,
  );
  expect(visible(container)).toEqual(["0"]);
  expect(
    container.querySelector(".c-overflow-list-overflow")?.textContent,
  ).toBe("+3");
  act(() => window.dispatchEvent(new Event("resize")));
  expect(changed.mock.calls).toEqual([[3]]);
});

it("uses the nearest provider namespace for the list and marker without remounting them", () => {
  const draw = (prefixCls: string) => <ConfigProvider prefixCls={prefixCls}>
    <OverflowList style={{width: 120}} min={1} renderOverflow={({number}) => <span>Hidden {number}</span>}>
      {items([90, 90])}
    </OverflowList>
  </ConfigProvider>;
  const {getByText, rerender} = render(draw("queue"));
  const marker = getByText("Hidden 1").parentElement!;
  const root = marker.parentElement!;
  expect(root.classList.contains("queue-overflow-list")).toBe(true);
  expect(marker.className).toBe("queue-overflow-list-overflow");
  rerender(draw("dispatch"));
  expect(getByText("Hidden 1").parentElement).toBe(marker);
  expect(marker.parentElement).toBe(root);
  expect(root.classList.contains("dispatch-overflow-list")).toBe(true);
  expect(marker.className).toBe("dispatch-overflow-list-overflow");
});
