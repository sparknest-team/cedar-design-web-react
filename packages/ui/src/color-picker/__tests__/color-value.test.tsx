import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { formatInputToHSVA, formatInputToRgb } from "../../_utils/color";
import { useColorValue } from "../use-color-value";

it("parses complete numeric, percentage and hex colors and clamps channels", () => {
  expect(formatInputToRgb(" RGBA(300, -10%, 50%, 150%) ")).toEqual({ r: 255, g: 0, b: 127.5, a: 1 });
  expect(formatInputToRgb("#0F08")).toEqual({ r: 0, g: 255, b: 0, a: 136 / 255 });
  for (const bad of ["invalid", "rgb(1,,2,3)", "rgb(1,2,3) tail", "#12345"]) {
    expect(formatInputToRgb(bad)).toBe(false);
  }
});
it("restores rejected proposals and responds silently to parent updates", () => {
  const onChange = vi.fn();
  const { result, rerender } = renderHook(({ value }) => useColorValue({ value, format: "rgb", onChange }), { initialProps: { value: "#fff" } });
  act(() => result.current.propose(formatInputToHSVA("#0000FF80")));
  expect(onChange).toHaveBeenCalledWith("rgba(0, 0, 255, 0.50)");
  expect(result.current.formatted).toBe("rgb(255, 255, 255)");
  act(() => result.current.propose({ ...result.current.current, h: 0.5 }));
  expect(result.current.current.h).toBe(0.5);
  rerender({ value: "#00ff00" });
  expect(result.current.formatted).toBe("rgb(0, 255, 0)");
  expect(onChange).toHaveBeenCalledTimes(1);
});
it("retains uncontrolled edits, ignores later defaults and blocks disabled edits", () => {
  const onChange = vi.fn();
  const { result, rerender } = renderHook((props) => useColorValue({ ...props, onChange }), { initialProps: { defaultValue: "#abc", disabled: false, disabledAlpha: false } });
  act(() => result.current.propose(formatInputToHSVA("#0F08")));
  expect(result.current.formatted).toBe("#00FF0088");
  rerender({ defaultValue: "#f00", disabled: true, disabledAlpha: true });
  act(() => result.current.propose(formatInputToHSVA("#fff")));
  expect(result.current.formatted).toBe("#00FF00");
  expect(onChange).toHaveBeenCalledTimes(1);
});

it("uses the controlled alpha precision of the RGB output format", () => {
  const onChange = vi.fn();
  const initial = "rgba(12, 34, 56, 0.504)";
  const updated = "rgba(12, 34, 56, 0.506)";
  const { result, rerender } = renderHook(
    ({ value }) => useColorValue({ value, format: "rgb", onChange }),
    { initialProps: { value: initial } },
  );
  act(() => result.current.propose(formatInputToHSVA(updated)));
  expect(onChange).toHaveBeenCalledExactlyOnceWith("rgba(12, 34, 56, 0.51)");
  expect(result.current.formatted).toBe("rgba(12, 34, 56, 0.50)");
  rerender({ value: updated });
  expect(result.current.formatted).toBe("rgba(12, 34, 56, 0.51)");
  expect(onChange).toHaveBeenCalledTimes(1);
});
