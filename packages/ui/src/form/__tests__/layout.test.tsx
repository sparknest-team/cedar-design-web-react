import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ConfigProvider } from "../../config-provider";
import { Switch } from "../../switch";
import { Form } from "../index";
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it("applies responsive grid columns, item overrides and nested field IDs", () => {
  const view = render(<Form layout="horizontal" id="prefs" labelAlign="start" contentAlign="end"
    labelColProps={{span:6, md:4}} wrapperColProps={{span:18}} labelColStyle={{color:"red"}}>
    <Form.Item field="rows[0].value" label="First" contentClass="first-body"><input /></Form.Item>
    <Form.Item label="Second" labelColFlex="8rem" labelAlign="end" contentAlign="center" labelColStyle={{color:"blue"}}
      rowClass="second-row" required asteriskPosition="end"><input /></Form.Item>
    <Form.Item layout="vertical" label="Vertical"><input /></Form.Item>
  </Form>);
  const first = screen.getByText("First").parentElement!;
  expect(first.className).toContain("c-col--span-6");
  expect(first.className).toContain("c-col--span-md-4");
  expect(first.style.color).toBe("red");
  expect(first.style.justifyContent).toBe("flex-start");
  expect(view.container.querySelector("#prefs-rows_0_value")?.className).toContain("c-col--span-18");
  expect(view.container.querySelector<HTMLElement>(".first-body")?.style.justifyContent).toBe("flex-end");
  const secondLabel = screen.getByText("Second");
  const second = secondLabel.parentElement!;
  expect(second.style.flex).toBe("0 0 8rem");
  expect(second.style.color).toBe("blue");
  expect(second.style.justifyContent).toBe("flex-end");
  const secondSymbol = secondLabel.querySelector("strong.c-form-item-label-required-symbol");
  expect(secondSymbol?.querySelector("svg")).toBeTruthy();
  expect(secondLabel.lastElementChild).toBe(secondSymbol);
  expect(secondLabel.firstChild?.textContent).toBe("Second");
  expect(second.closest(".second-row")?.className).toContain("c-row--nowrap");
  expect(screen.getByText("Vertical").parentElement!.className).not.toContain("c-col--span-");
});

it("recomputes the common label width when items disappear or explicitly set their flex", () => {
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(function(this: HTMLElement) {
    return this.tagName === "LABEL" ? (this.textContent ?? "").length * 10 : 0;
  });
  const tree = (mode: "auto" | "fixed" | "hidden") => <Form layout="horizontal" autoLabelWidth>
    <Form.Item label="Short"><input /></Form.Item>
    <Form.Item label="Long label" hideLabel={mode === "hidden"} labelColFlex={mode === "fixed" ? "6rem" : undefined}><input /></Form.Item>
  </Form>;
  const view = render(tree("auto"));
  const column = screen.getByText("Short").parentElement!;
  expect(column.style.flex).toBe("0 0 100px");
  view.rerender(tree("fixed"));
  expect(column.style.flex).toBe("0 0 50px");
  expect(screen.getByText("Long label").parentElement!.style.flex).toBe("0 0 6rem");
  view.rerender(tree("auto"));
  view.rerender(tree("hidden"));
  expect(column.style.flex).toBe("0 0 50px");
});

it("measures the tooltip button and keeps it independent of the native label and form submission", async () => {
  vi.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockImplementation(function(this: HTMLElement) {
    return this.tagName === "LABEL" ? 50 : this.tagName === "BUTTON" ? 18 : 0;
  });
  const submit = vi.fn();
  const rowClick = vi.fn();
  const tree = (hint?: string) => <Form layout="horizontal" autoLabelWidth onSubmit={submit}>
    <Form.Item label="Alerts" tooltip={hint} onClick={rowClick}><Switch /></Form.Item>
  </Form>;
  const view = render(tree("Notification details"));
  const trigger = screen.getByRole("button", {name:"Notification details"});
  const control = screen.getByRole("switch", {name:"Alerts"});
  const column = screen.getByText("Alerts").parentElement!;
  expect(column.style.flexBasis).toBe("68px");
  fireEvent.focus(trigger);
  const tip = await screen.findByRole("tooltip");
  expect(trigger.getAttribute("aria-describedby")).toBe(tip.id);
  fireEvent.keyDown(trigger, {key:"Escape"});
  await waitFor(() => expect(screen.queryByRole("tooltip")).toBeNull());
  fireEvent.click(trigger);
  expect(control.getAttribute("aria-checked")).toBe("false");
  expect(rowClick).not.toHaveBeenCalled();
  expect(submit).not.toHaveBeenCalled();
  view.rerender(tree());
  expect(column.style.flexBasis).toBe("50px");
});

it("renders the required symbol markup from required or rules, respects hideAsterisk/readPretty, and syncs help/config classes", () => {
  const view = render(
    <ConfigProvider size="lg">
      <Form rules={{ fromFormRule: [{ required: true }] }}>
        <Form.Item label="Start required" required showColon help="Helpful hint">
          <input />
        </Form.Item>
        <Form.Item field="fromFormRule" label="Rule required" asteriskPosition="end" showColon>
          <input />
        </Form.Item>
        <Form.Item label="Hidden asterisk" required hideAsterisk>
          <input />
        </Form.Item>
        <Form.Item label="Read pretty" required readPretty>
          <Switch />
        </Form.Item>
      </Form>
    </ConfigProvider>,
  );

  expect(view.container.querySelector("form")?.classList.contains("c-form-size-lg")).toBe(true);
  expect(view.container.querySelector(".c-form-item-content-wrapper > .c-form-item-content")).toBeTruthy();

  const startLabel = screen.getByText(/Start required/);
  const startItem = startLabel.closest(".c-form-item")!;
  expect(startItem.classList.contains("c-form-item-has-help")).toBe(true);
  const startSymbol = startLabel.querySelector("strong.c-form-item-label-required-symbol");
  expect(startSymbol?.getAttribute("aria-hidden")).toBe("true");
  expect(startSymbol?.querySelector("svg")).toBeTruthy();
  expect(startLabel.firstElementChild).toBe(startSymbol);
  expect(startLabel.textContent).toBe("Start required:");

  const ruleLabel = screen.getByText(/Rule required/);
  expect(ruleLabel.closest(".c-form-item")?.classList.contains("c-form-item-has-help")).toBe(false);
  const ruleSymbol = ruleLabel.querySelector("strong.c-form-item-label-required-symbol");
  expect(ruleSymbol?.querySelector("svg")).toBeTruthy();
  expect(ruleLabel.childNodes[0]?.textContent).toBe("Rule required");
  expect(ruleLabel.childNodes[1]).toBe(ruleSymbol);
  expect(ruleLabel.childNodes[2]?.textContent).toBe(":");

  expect(screen.getByText("Hidden asterisk").querySelector(".c-form-item-label-required-symbol")).toBeNull();
  expect(screen.getByText("Read pretty").querySelector(".c-form-item-label-required-symbol")).toBeNull();
});
