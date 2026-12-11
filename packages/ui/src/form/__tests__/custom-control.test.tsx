import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Form, useFormItem, type FormItemControlOptions } from "../index";
afterEach(cleanup);

function Control(props: FormItemControlOptions) {
  const field = useFormItem(props);
  return <button type="button" disabled={field.mergedDisabled} onBlur={field.eventHandlers?.onBlur}
    onClick={() => field.formItemCtx.updateValidateState?.("custom", {status:"error", message:"Custom error"})}>
    {[field.mergedSize, field.mergedReadonly, field.mergedError, field.feedback].join("/")}
  </button>;
}

it("resolves custom control overrides, opt-out and form defaults outside items", () => {
  render(<Form size="lg" readOnly disabled><Control/><Form.Item size="sm">
    <Control disabled={false} readOnly={false}/><Control uninject/></Form.Item></Form>);
  const [form, item, independent] = screen.getAllByRole("button") as HTMLButtonElement[];
  expect(form.disabled).toBe(true);
  expect(form.textContent).toBe("lg/true/false/");
  expect(item.disabled).toBe(false);
  expect(item.textContent).toBe("sm/false/false/");
  expect(independent.textContent).toBe("/false/false/");
});

it("validates on forwarded blur and withdraws feedback when the custom control unmounts", async () => {
  const model = {name:""};
  const tree = (visible: boolean) => <Form model={model}><Form.Item field="name" feedback
    rules={{required:true,message:"Enter name"}} validateTrigger="blur">{visible && <Control/>}</Form.Item></Form>;
  const view = render(tree(true));
  fireEvent.blur(screen.getByRole("button"));
  await screen.findByText("Enter name");
  expect(screen.getByRole("button").textContent).toContain("/true/error");
  fireEvent.click(screen.getByRole("button"));
  await screen.findByText(/Custom error/);
  view.rerender(tree(false));
  await waitFor(() => expect(screen.queryByText(/Custom error/)).toBeNull());
  expect(screen.getByText("Enter name")).toBeTruthy();
});
