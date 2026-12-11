import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ColorPanel } from "../ColorPanel";
import { useColorValue } from "../use-color-value";

afterEach(cleanup);

function Panel({ value, format = "hex", disabledAlpha, onChange }: {
  value?: string; format?: "hex" | "rgb"; disabledAlpha?: boolean; onChange: (value: string) => void;
}) {
  const model = useColorValue({ value, format, defaultValue: "#12345680", onChange, disabledAlpha });
  return <ColorPanel model={model} format={format} disabledAlpha={disabledAlpha} showHistory historyColors={["#0F08", "invalid"]} />;
}

it("keeps partial hex edits until commit and restores rejected pastes", () => {
  const onChange = vi.fn();
  const { getByLabelText, rerender } = render(<Panel value="#12345680" onChange={onChange} />);
  const hex = getByLabelText("十六进制颜色") as HTMLInputElement;
  fireEvent.focus(hex);
  fireEvent.change(hex, { target: { value: "0f0" } });
  expect(onChange).not.toHaveBeenCalled();
  fireEvent.blur(hex);
  expect(onChange).toHaveBeenLastCalledWith("#00FF0080");
  expect(hex.value).toBe("123456");
  fireEvent.paste(hex, { clipboardData: { getData: () => "#abcdef" } });
  expect(onChange).toHaveBeenLastCalledWith("#ABCDEF80");
  expect(hex.value).toBe("123456");
  rerender(<Panel value="#ABCDEF80" onChange={onChange} />);
  expect(hex.value).toBe("ABCDEF");
});

it("keeps input mode independent of output format and applies swatch alpha atomically", () => {
  const onChange = vi.fn();
  const { getByRole, getByLabelText, queryByLabelText, rerender } = render(<Panel onChange={onChange} />);
  rerender(<Panel format="rgb" onChange={onChange} />);
  expect(getByLabelText("十六进制颜色")).toBeTruthy();
  fireEvent.click(getByRole("button", { name: "Select color #0F08" }));
  expect(onChange).toHaveBeenLastCalledWith("rgba(0, 255, 0, 0.53)");
  fireEvent.click(getByRole("button", { name: "Select color invalid" }));
  expect(onChange).toHaveBeenCalledTimes(1);
  const format = getByRole("combobox");
  fireEvent.keyDown(format, {key: "Enter"});
  fireEvent.keyDown(format, {key: "ArrowDown"});
  fireEvent.keyDown(format, {key: "Enter"});
  expect((format as HTMLInputElement).value).toBe("RGB");
  const red = getByLabelText("红色");
  fireEvent.focus(red);
  fireEvent.change(red, { target: { value: "255" } });
  fireEvent.blur(red);
  expect(onChange).toHaveBeenLastCalledWith("rgba(255, 255, 0, 0.53)");
  rerender(<Panel disabledAlpha onChange={onChange} />);
  expect(queryByLabelText("不透明度")).toBeNull();
});
