import { createRef } from "react";
import { act, render, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { Form, type FormInstance } from "../Form";
import { Slider } from "../../slider";
import { Input } from "../../input";
import { Textarea } from "../../textarea";
import { InputTag } from "../../input-tag";

it.each(["open", "closed"] as const)("keeps deferred slider descriptions local to the control root (%s shadow root)", async mode => {
  const host = document.createElement("div");
  const shadow = host.attachShadow({ mode });
  const mount = document.createElement("div");
  const localPopup = document.createElement("div");
  shadow.append(mount, localPopup);
  document.body.append(host);
  const form = createRef<FormInstance>();
  const model = { budget: [20, 60] };
  const contents = (popupContainer: HTMLElement, help?: string) => (
    <Form ref={form} model={model}>
      <p id="budget-hint">Budget for this quarter</p>
      <Form.Item field="budget" label="Budget" validateStatus={help ? "danger" : undefined} help={help}>
        <Slider open editMode="click" popupContainer={popupContainer} range showInput showTooltip={false}
          aria-describedby="budget-hint" ariaLabel={["Minimum budget", "Maximum budget"]} />
      </Form.Item>
    </Form>
  );
  const view = render(contents(document.body, "Check this range"), { container: mount });
  function check(root: Document | ShadowRoot, message?: string) {
    const dialog = root.querySelector<HTMLElement>('[role="dialog"]')!;
    expect(dialog).toBeTruthy();
    const controls = within(dialog);
    const described = [...controls.getAllByRole("slider"), ...Array.from(dialog.querySelectorAll("input"))];
    expect(described).toHaveLength(4);
    const references = described.map(control => control.getAttribute("aria-describedby")?.split(/\s+/) ?? []);
    for (const ids of references) {
      expect(ids[0]).toBe("budget-hint");
      const feedback = ids.slice(1).map(id => root.getElementById(id));
      expect(feedback.map(element => element?.textContent)).toEqual(message ? [message] : []);
      const mirrors = root === document ? feedback : [];
      expect(mirrors.map(element => element?.hidden)).toEqual(message && root === document ? [true] : []);
      expect(mirrors.some(element => element?.hasAttribute("role"))).toBe(false);
    }
    return references[0]?.[1];
  }
  try {
    const initial = check(document, "Check this range");
    await act(async () => { form.current!.setFields({ budget: { message: "Server rejected this range" } }); });
    expect(check(document, "Server rejected this range")).toBe(initial);
    view.rerender(contents(localPopup, "Check this range"));
    expect(check(shadow, "Server rejected this range")).not.toBe(initial);
    view.rerender(contents(document.body, "Check this range"));
    expect(check(document, "Server rejected this range")).toBe(initial);
    await act(async () => { form.current!.clearValidate(); });
    check(document, "Check this range");
    view.rerender(contents(document.body));
    check(document);
    expect(initial && document.getElementById(initial)).toBeNull();
  } finally {
    view.unmount();
    host.remove();
  }
});

it.each([["Input", Input], ["Input.Password", Input.Password], ["Textarea", Textarea]] as const)(
  "announces Form.Item feedback on the actual %s inside a portaled editor",
  (_name, Field) => {
    const host = document.createElement("div");
    const shadow = host.attachShadow({mode: "open"});
    const mount = document.createElement("div");
    const localPopup = document.createElement("div");
    const localHint = document.createElement("p");
    const externalHint = document.createElement("p");
    for (const hint of [localHint, externalHint]) {
      hint.id = "format-hint";
      hint.textContent = "Use the delivery format";
    }
    shadow.append(mount, localPopup, localHint);
    document.body.append(host, externalHint);
    const model = {note: "Ready"};
    const contents = (popupContainer: HTMLElement, help?: string) => <Form model={model}>
      <Form.Item field="note" label="Dispatch note" validateStatus={help ? "danger" : undefined} help={help}>
        <Field open editMode="click" popupContainer={popupContainer} value={model.note}
          aria-describedby={"format-hint\tformat-hint"} />
      </Form.Item>
    </Form>;
    const view = render(contents(document.body, "Check this note"), {container: mount});
    function check(root: Document | ShadowRoot, text?: string) {
      const dialog = root.querySelector('[role="dialog"]')!;
      const control = dialog.querySelector("input, textarea")!;
      expect(control).toBeTruthy();
      const ids = control.getAttribute("aria-describedby")?.split(" ") ?? [];
      expect(ids[0]).toBe("format-hint");
      expect(root.getElementById(ids[0]!)?.textContent).toBe("Use the delivery format");
      expect(ids.slice(1).map(id => root.getElementById(id)?.textContent)).toEqual(text ? [text] : []);
      expect(dialog.getAttribute("aria-describedby")).toBe(control.getAttribute("aria-describedby"));
      return ids[1];
    }
    try {
      const mirror = check(document, "Check this note");
      expect(document.getElementById(mirror!)?.hidden).toBe(true);
      view.rerender(contents(document.body, "Dispatch note is required"));
      expect(check(document, "Dispatch note is required")).toBe(mirror);
      view.rerender(contents(localPopup, "Dispatch note is required"));
      expect(check(shadow, "Dispatch note is required")).not.toBe(mirror);
      view.rerender(contents(document.body));
      check(document);
      expect(document.getElementById(mirror!)).toBeNull();
    } finally {
      view.unmount();
      host.remove();
      externalHint.remove();
    }
  },
);

it("associates form feedback with the portaled InputTag search field", () => {
  const host = document.createElement("div");
  const shadow = host.attachShadow({mode: "open"});
  const mount = document.createElement("div"), localPopup = document.createElement("div");
  shadow.append(mount, localPopup);
  document.body.append(host);
  const tree = (popupContainer: HTMLElement, help?: string) => <Form>
    <Form.Item label="Pickup routes" validateStatus={help ? "danger" : undefined} help={help}>
      <InputTag editMode="click" open popupContainer={popupContainer} />
    </Form.Item>
  </Form>;
  const view = render(tree(document.body, "Choose a valid pickup route"), {container: mount});
  function feedback(root: Document | ShadowRoot) {
    const panel = root.querySelector('[role="dialog"]')!;
    const field = panel.querySelector('input')!;
    const references = field.getAttribute("aria-describedby")?.split(" ") ?? [];
    return references.map(id => root.getElementById(id)?.textContent);
  }
  try {
    expect(feedback(document)).toEqual(["Choose a valid pickup route"]);
    view.rerender(tree(document.body, "The route is closed"));
    expect(feedback(document)).toEqual(["The route is closed"]);
    view.rerender(tree(localPopup, "The route is closed"));
    expect(feedback(shadow)).toEqual(["The route is closed"]);
    view.rerender(tree(localPopup));
    expect(feedback(shadow)).toEqual([]);
  } finally {
    view.unmount();
    host.remove();
  }
});
