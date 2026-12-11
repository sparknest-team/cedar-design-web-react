import { createRef } from "react";
import { act, cleanup, render } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Form, type FormInstance } from "../index";
import * as scrolling from "../scroll";
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

it("scrolls to the first or last rendered invalid item, also for numeric field names", async () => {
  const positions = vi.spyOn(scrolling, "scrollField").mockImplementation(() => undefined);
  const ref = createRef<FormInstance>();
  const model = {"10":"", "2":""};
  const tree = (mode: "start" | "end") => <Form model={model} ref={ref} scrollToError={mode} scrollToErrorOffsetY="12px">
    {["10","2"].map(field => <Form.Item field={field} key={field} required />)}
  </Form>;
  const view = render(tree("start"));
  await act(async () => { await ref.current!.validate(); });
  expect(positions.mock.calls[0][0].id).toBe("10");
  expect(positions.mock.calls[0][1]).toBe(12);
  view.rerender(tree("end"));
  await act(async () => { await ref.current!.validate(); });
  expect(positions.mock.calls[1][0].id).toBe("2");
  await act(async () => { await ref.current!.validateField("10"); });
  expect(positions.mock.calls[2][0].id).toBe("10");
  const eligible = positions.mock.calls[2][2];
  expect(eligible()).toBe(true);
  act(() => ref.current!.clearValidate("10"));
  expect(eligible()).toBe(false);
});

it("preserves an explicit scroll requested from the validation callback", async () => {
  const positions = vi.spyOn(scrolling, "scrollField").mockImplementation(() => undefined);
  const ref = createRef<FormInstance>();
  render(<Form ref={ref} scrollToError="start" model={{first:"",second:"x"}}>
    <Form.Item field="first" required/><Form.Item field="second"/>
  </Form>);
  await act(async () => { await ref.current!.validate(() => ref.current!.scrollToField("second")); });
  expect(positions.mock.calls.map(call => call[0].id)).toEqual(["second"]);
});

it("resolves duplicate nested paths in rendered order within the owning form", async () => {
  const positions = vi.spyOn(scrolling, "scrollField").mockImplementation(() => undefined);
  const ref = createRef<FormInstance>();
  const target = "rows[0].name";
  const tree = (keys: string[]) => <Form id="order" ref={ref} scrollToError="end">
    {keys.map(key => <Form.Item key={key} data-row={key} field={target} required />)}
  </Form>;
  const view = render(tree(["first", "second"]));
  view.rerender(tree(["second", "first"]));
  act(() => ref.current!.scrollToField(target));
  await act(async () => { await ref.current!.validate(); });
  expect(positions).toHaveBeenCalledTimes(2);
  for (const [node] of positions.mock.calls) {
    expect(node.id).toBe("order-rows_0_name");
    expect(node.closest("[data-row]")?.getAttribute("data-row")).toBe("second");
  }
  const current = positions.mock.calls[1][2];
  act(() => ref.current!.scrollToField("missing"));
  expect(current()).toBe(false);
});

it("locates a consumer-provided target inside the form and ignores a matching external id", () => {
  const positions = vi.spyOn(scrolling, "scrollField").mockImplementation(() => undefined);
  const ref = createRef<FormInstance>();
  const view = render(<><div id="contact-email"/><Form id="contact" ref={ref}><input id="contact-email"/></Form></>);
  ref.current!.scrollToField("email");
  const [node, , current] = positions.mock.calls[0];
  expect(node).toBe(view.container.querySelector("input"));
  expect(current()).toBe(true);
  view.unmount();
  expect(current()).toBe(false);
});

it("distinguishes registered fields whose compatibility IDs collide", async () => {
  const positions = vi.spyOn(scrolling, "scrollField").mockImplementation(() => undefined);
  const ref = createRef<FormInstance>();
  render(<Form id="contact" ref={ref} scrollToError="start" model={{contact:{email:"first"}, contact_email:""}}>
    <Form.Item field="contact.email" required />
    <Form.Item field="contact_email" required />
  </Form>);

  act(() => ref.current!.scrollToField("contact_email"));
  await act(async () => { await ref.current!.validate(); });
  expect(positions).toHaveBeenCalledTimes(2);
  for (const [node] of positions.mock.calls) {
    expect(node.id).toBe("contact-contact_email");
    expect(node.closest("[data-field]")?.getAttribute("data-field")).toBe("contact_email");
  }
});
