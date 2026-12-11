import userEvent from "@testing-library/user-event";
import { onTestFinished, afterEach, expect, it, vi } from "vitest";
import { hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import {
  act,
  cleanup,
  render,
  fireEvent,
  within,
} from "@testing-library/react";
import { Segmented } from "..";
import { FormFieldContext } from "../../form/context";
afterEach(cleanup);

it.each(["capture", "bubble"] as const)("respects a native selection click canceled during %s", phase => {
  const update = vi.fn(), change = vi.fn(), notify = vi.fn();
  let cancel = true;
  const prevent = (event: { preventDefault(): void }) => { if (cancel) event.preventDefault(); };
  const view = render(<FormFieldContext.Provider value={{notify}}>
    <div onClickCapture={phase === "capture" ? prevent : undefined} onClick={phase === "bubble" ? prevent : undefined}>
      <Segmented options={["week", "month"]} defaultValue="week" onValueChange={update} onChange={change} />
    </div>
  </FormFieldContext.Provider>);
  const choice = view.getByRole("radio", {name:"month"}) as HTMLInputElement;
  expect(fireEvent.click(choice)).toBe(false);
  expect(choice.checked).toBe(false);
  expect((view.getByRole("radio", {name:"week"}) as HTMLInputElement).checked).toBe(true);
  expect(update).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
  expect(notify).not.toHaveBeenCalledWith("change");

  cancel = false;
  fireEvent.click(choice);
  expect(choice.checked).toBe(true);
  expect(update).toHaveBeenCalledOnce();
  expect(change).toHaveBeenCalledOnce();
});

it("restores rejected proposals and retains the uncontrolled initial value", () => {
  const options = [
    { value: 1, label: "Numeric" },
    { value: "1", label: "Text" },
    { value: 1, label: "Duplicate" },
    0,
  ];
  const onChange = vi.fn();
  const draw = (value?: number) => (
    <Segmented
      options={options}
      value={value}
      defaultValue="1"
      onChange={onChange}
    />
  );
  const view = render(draw(1));
  const radios = () => view.getAllByRole("radio") as HTMLInputElement[];
  expect(radios()).toHaveLength(3);
  fireEvent.click(radios()[1]);
  expect(radios().map((r) => r.checked)).toEqual([true, false, false]);
  expect(onChange.mock.calls[0][0]).toBe("1");
  view.rerender(draw());
  expect(radios()[1].checked).toBe(true);
  fireEvent.click(radios()[2]);
  expect(radios()[2].checked).toBe(true);
});
it("inherits form state and exposes native submission, descriptions and labels", () => {
  const notify = vi.fn();
  const draw = (readOnly?: boolean) => (
    <FormFieldContext.Provider
      value={{
        size: "lg",
        readOnly: true,
        descriptionId: "error",
        invalid: true,
        notify,
      }}
    >
      <form>
        <Segmented
          name="plan"
          options={["week", "month", { value: "year", disabled: true }]}
          defaultValue="week"
          readOnly={readOnly}
          renderLabel={({ data }) => String(data.value).toUpperCase()}
          aria-describedby="details"
        />
      </form>
    </FormFieldContext.Provider>
  );
  const view = render(draw());
  const group = view.getByRole("radiogroup");
  expect(group.className).toContain("size-lg");
  expect(group.getAttribute("aria-describedby")).toBe("details error");
  const month = view.getByRole("radio", { name: "MONTH" }) as HTMLInputElement;
  expect(month.getAttribute("aria-invalid")).toBe("true");
  fireEvent.click(month);
  expect(notify).not.toHaveBeenCalled();
  expect(new FormData(month.form!).get("plan")).toBe("week");
  view.rerender(draw(false));
  fireEvent.click(month);
  expect(new FormData(month.form!).get("plan")).toBe("month");
  expect(notify).toHaveBeenCalledExactlyOnceWith("change");
});

it("hydrates distinct native groups in place and submits each selection independently", () => {
  const onChange = vi.fn();
  const page = (
    <form>
      <Segmented
        aria-label="Period"
        options={["week", "month"]}
        defaultValue="week"
        onChange={onChange}
      />
      <Segmented
        aria-label="Unit"
        orientation="vertical"
        options={["hours", "days"]}
        defaultValue="days"
      />
    </form>
  );
  const host = document.createElement("div");
  const markup = renderToString(page);
  expect(renderToString(page)).toBe(markup);
  host.innerHTML = markup;
  document.body.appendChild(host);
  const initial = Array.from(host.querySelectorAll("input"));
  const names = initial.map((input) => input.name);
  expect(names[0]).toBeTruthy();
  expect(names[0]).toBe(names[1]);
  expect(names[2]).toBe(names[3]);
  expect(names[0]).not.toBe(names[2]);

  const onRecoverableError = vi.fn();
  let root: Root | undefined;
  try {
    act(() => {
      root = hydrateRoot(host, page, { onRecoverableError });
    });
    const hydrated = host.querySelectorAll("input");
    initial.forEach((node, i) => {
      expect(hydrated[i]).toBe(node);
      expect(node.name).toBe(names[i]);
    });
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(initial.map((node) => node.checked)).toEqual([
      true,
      false,
      false,
      true,
    ]);
    fireEvent.click(within(host).getByRole("radio", { name: "month" }));
    expect(onChange).toHaveBeenCalledTimes(1);
    const submission = new FormData(initial[0].form!);
    expect(submission.get(names[0])).toBe("month");
    expect(submission.get(names[2])).toBe("days");
  } finally {
    act(() => root?.unmount());
    host.remove();
  }
});

it("selects a focused configured option with Space", async () => {
  Segmented.setPropsDefaults({options:["Day","Week"], defaultValue:"Day"});
  onTestFinished(() => Segmented.setPropsDefaults({options:undefined, defaultValue:undefined}));
  const change = vi.fn();
  const view = render(<Segmented onChange={change}/>);
  const [day, week] = view.getAllByRole("radio") as HTMLInputElement[];
  expect(day.checked).toBe(true);
  week.focus();
  await userEvent.keyboard("[Space]");
  expect(week.checked).toBe(true);
  expect(change.mock.calls.map(([value]) => value)).toEqual(["Week"]);
});

it("proposes a value before notifying about the originating change", () => {
  const events: string[] = [];
  const view = render(<Segmented value="day" options={["day", "week"]}
    onValueChange={value => events.push("proposal:" + value)}
    onChange={(value, event) => events.push("change:" + value + ":" + event.type)} />);
  const week = view.getByRole("radio", { name: "week" }) as HTMLInputElement;
  fireEvent.click(week);
  expect(events).toEqual(["proposal:week", "change:week:click"]);
  expect(week.checked).toBe(false);
  fireEvent.click(view.getByRole("radio", { name: "day" }));
  expect(events).toHaveLength(2);
});
