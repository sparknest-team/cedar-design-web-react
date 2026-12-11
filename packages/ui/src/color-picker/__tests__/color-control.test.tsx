import { cleanup, fireEvent, render } from "@testing-library/react";
import { Activity } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { ColorControl } from "../ColorControl";
import { useColorValue } from "../use-color-value";

afterEach(cleanup);

function Controls({ disabled = false, change = () => {} }: { disabled?: boolean; change?: (value: string) => void }) {
  const model = useColorValue({ defaultValue: "#888", onChange: change });
  return (["palette", "hue", "alpha"] as const).map((kind) =>
    <ColorControl key={kind} kind={kind} disabled={disabled} {...model} />);
}

it("announces channel values, supports endpoints and larger palette steps", () => {
  const { getByRole, rerender } = render(<Controls />);
  const hue = getByRole("slider", { name: "色相" });
  const alpha = getByRole("slider", { name: "不透明度" });
  const palette = getByRole("application");
  fireEvent.keyDown(hue, { key: "End" });
  expect(hue.getAttribute("aria-valuenow")).toBe("360");
  fireEvent.keyDown(hue, { key: "Home" });
  fireEvent.keyDown(hue, { key: "ArrowUp" });
  expect(hue.getAttribute("aria-valuenow")).toBe("4");
  fireEvent.keyDown(alpha, { key: "ArrowLeft" });
  expect(alpha.getAttribute("aria-valuenow")).toBe("99");
  fireEvent.keyDown(palette, { key: "ArrowRight", shiftKey: true });
  expect(palette.getAttribute("aria-valuetext")).toContain("饱和度 10%");
  rerender(<Controls disabled />);
  fireEvent.keyDown(alpha, { key: "Home" });
  expect(alpha.getAttribute("aria-valuenow")).toBe("99");
  expect(palette.tabIndex).toBe(-1);
});

it("uses the owner window, subtracts borders and releases a drag when disabled", () => {
  const frame = document.createElement("iframe");
  document.body.append(frame);
  try {
    const change = vi.fn();
    const { getByRole, rerender, unmount } = render(<Controls change={change} />, { container: frame.contentDocument!.body });
    const alpha = getByRole("slider", { name: "不透明度" });
    Object.defineProperties(alpha, { clientWidth: { value: 100 }, clientLeft: { value: 2 } });
    fireEvent.mouseDown(alpha, { clientX: 52, button: 0 });
    expect(alpha.getAttribute("aria-valuenow")).toBe("50");
    fireEvent.mouseMove(window, { clientX: 25, buttons: 1 });
    expect(change).toHaveBeenCalledTimes(1);
    fireEvent.mouseMove(frame.contentWindow!, { clientX: 27, buttons: 1 });
    expect(alpha.getAttribute("aria-valuenow")).toBe("25");
    rerender(<Controls disabled change={change} />);
    fireEvent.mouseMove(frame.contentWindow!, { clientX: 92, buttons: 1 });
    expect(change).toHaveBeenCalledTimes(2);
    unmount();
  } finally { frame.remove(); }
});

it("retires color drags when Activity hides the panel and rejects stale owner-window callbacks", () => {
  const change = vi.fn();
  const draw = (hidden: boolean) => <Activity mode={hidden ? "hidden" : "visible"}>
    <Controls change={change} />
  </Activity>;
  const view = render(draw(false));
  const add = vi.spyOn(window, "addEventListener");
  const remove = vi.spyOn(window, "removeEventListener");
  try {
    const alpha = view.getByRole("slider", { name: "不透明度" });
    Object.defineProperty(alpha, "clientWidth", { value: 100 });
    fireEvent.mouseDown(alpha, { clientX: 25, button: 0 });
    const stale = add.mock.calls.find(([name]) => name === "mousemove")?.[1] as EventListener;
    expect(stale).toBeTypeOf("function");
    expect(change).toHaveBeenCalledTimes(1);
    view.rerender(draw(true));
    expect(remove.mock.calls.some(([name, listener]) => name === "mousemove" && listener === stale)).toBe(true);
    fireEvent.mouseMove(window, { clientX: 75, buttons: 1 });
    stale(new MouseEvent("mousemove", { clientX: 80, buttons: 1 }));
    expect(change).toHaveBeenCalledTimes(1);

    view.rerender(draw(false));
    fireEvent.mouseDown(alpha, { clientX: 40, button: 0 });
    stale(new MouseEvent("mousemove", { clientX: 90, buttons: 1 }));
    expect(change).toHaveBeenCalledTimes(2);
    fireEvent.mouseMove(window, { clientX: 60, buttons: 1 });
    expect(change).toHaveBeenCalledTimes(3);
    expect(alpha.getAttribute("aria-valuenow")).toBe("60");
  } finally {
    view.unmount();
    add.mockRestore();
    remove.mockRestore();
  }
});
