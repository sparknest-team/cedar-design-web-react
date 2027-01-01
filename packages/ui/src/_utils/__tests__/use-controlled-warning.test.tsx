import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Checkbox } from "../../checkbox";
import { Input } from "../../input";
import { Radio } from "../../radio";
import { Search } from "../../search";
import { Select } from "../../select";
import { Upload } from "../../upload";
import { VerificationCode } from "../../verification-code";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("warns once per mounted instance in DEV when controlled value/checked is passed without onChange on interactive controls", () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

  const view = render(<Input value="hello" aria-label="Name" />);
  expect(warn).toHaveBeenCalledTimes(1);
  expect(warn.mock.calls[0]?.[0]).toContain("[Input]");
  view.rerender(<Input value="world" aria-label="Name" />);
  expect(warn).toHaveBeenCalledTimes(1);
  view.unmount();

  warn.mockClear();
  render(
    <>
      <Select value="a" options={["a", "b"]} aria-label="City" />
      <Search value="kw" aria-label="Search" />
      <VerificationCode value="12" aria-label="Code" />
      <Upload value={[]} aria-label="Files" />
      <Checkbox checked={true}>Agree</Checkbox>
      <Radio checked={true}>Accept</Radio>
    </>,
  );
  expect(warn).toHaveBeenCalledTimes(6);

  warn.mockClear();
  render(
    <>
      <Input value="hello" readOnly aria-label="RO" />
      <Input value="hello" disabled aria-label="Dis" />
      <Input value="hello" readPretty aria-label="RP" />
      <Input value="hello" onChange={() => {}} aria-label="Controlled" />
      <Input defaultValue="hello" aria-label="Uncontrolled" />
      <Search model={{ q: "1" }} fields={[{ label: "Q", value: "q" }]} aria-label="ModelSearch" />
    </>,
  );
  expect(warn).not.toHaveBeenCalled();
});
