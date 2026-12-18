import { act, cleanup, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, it } from "vitest";
import { semanticStatuses } from "../../_utils/constant";
import { AutoComplete } from "../../auto-complete";
import { Cascader } from "../../cascader";
import { Checkbox, CheckboxGroup } from "../../checkbox";
import { Color } from "../../color";
import { ColorPicker } from "../../color-picker";
import { Date as DateField } from "../../date";
import { DateRange } from "../../date-range";
import { FieldDecorator } from "../../field-decorator";
import { Input, InputGroup } from "../../input";
import { InputNumber } from "../../input-number";
import { InputTag } from "../../input-tag";
import { Mention } from "../../mention";
import { PeopleSelect } from "../../people-select";
import { Radio, RadioGroup } from "../../radio";
import { Rate } from "../../rate";
import { Search } from "../../search";
import { Select } from "../../select";
import { Slider } from "../../slider";
import { Switch } from "../../switch";
import { Textarea } from "../../textarea";
import { Time } from "../../time";
import { TimeRange } from "../../time-range";
import { TreeSelect } from "../../tree-select";
import { Upload } from "../../upload";
import { VerificationCode } from "../../verification-code";
import { Form, FormItem, formItemProps, formProps, type FormInstance } from "../index";

afterEach(cleanup);

it("omits theme status props on Form and FormItem while FormItem validateStatus propagates across all form controls", () => {
  expect("status" in formProps).toBe(false);
  expect("status" in formItemProps).toBe(false);

  const { container } = render(
    <Form editMode="direct">
      <FormItem label="Input" validateStatus="warning"><Input /></FormItem>
      <FormItem label="Textarea" validateStatus="warning"><Textarea /></FormItem>
      <FormItem label="InputNumber" validateStatus="warning"><InputNumber /></FormItem>
      <FormItem label="InputTag" validateStatus="warning"><InputTag /></FormItem>
      <FormItem label="Mention" validateStatus="warning"><Mention /></FormItem>
      <FormItem label="Search" validateStatus="warning"><Search /></FormItem>
      <FormItem label="AutoComplete" validateStatus="warning"><AutoComplete /></FormItem>
      <FormItem label="Select" validateStatus="warning"><Select /></FormItem>
      <FormItem label="Cascader" validateStatus="warning"><Cascader /></FormItem>
      <FormItem label="TreeSelect" validateStatus="warning"><TreeSelect /></FormItem>
      <FormItem label="PeopleSelect" validateStatus="warning"><PeopleSelect /></FormItem>
      <FormItem label="Date" validateStatus="warning"><DateField /></FormItem>
      <FormItem label="DateRange" validateStatus="warning"><DateRange /></FormItem>
      <FormItem label="Time" validateStatus="warning"><Time /></FormItem>
      <FormItem label="TimeRange" validateStatus="warning"><TimeRange /></FormItem>
      <FormItem label="RadioGroup" validateStatus="warning"><RadioGroup options={[{ label: "A", value: "a" }]} /></FormItem>
      <FormItem label="CheckboxGroup" validateStatus="warning"><CheckboxGroup options={[{ label: "A", value: "a" }]} /></FormItem>
      <FormItem label="Switch" validateStatus="warning"><Switch /></FormItem>
      <FormItem label="VerificationCode" validateStatus="warning"><VerificationCode length={4} /></FormItem>
      <FormItem label="Slider" validateStatus="warning"><Slider /></FormItem>
      <FormItem label="Rate" validateStatus="warning"><Rate /></FormItem>
      <FormItem label="Upload" validateStatus="warning"><Upload /></FormItem>
      <FormItem label="Color" validateStatus="warning"><Color /></FormItem>
      <FormItem label="ColorPicker" validateStatus="warning"><ColorPicker /></FormItem>
    </Form>,
  );

  expect(container.querySelectorAll(".c-field-decorator--status-warning").length).toBeGreaterThanOrEqual(15);
  expect(container.querySelector(".c-radio--status-warning")).toBeTruthy();
  expect(container.querySelector(".c-checkbox--status-warning")).toBeTruthy();
  expect(container.querySelector(".c-switch--status-warning")).toBeTruthy();
  expect(container.querySelector(".c-verification-code--status-warning")).toBeTruthy();
  expect(container.querySelector(".c-slider--status-warning")).toBeTruthy();
  expect(container.querySelector(".c-rate--status-warning")).toBeTruthy();
  expect(container.querySelector(".c-upload--status-warning")).toBeTruthy();
  expect(container.querySelector(".c-color-picker--status-warning")).toBeTruthy();
  expect(container.querySelector(".c-color-picker-panel--status-warning")).toBeTruthy();
});

it("follows status precedence Control > Group > FormItem(validateStatus) and updates dynamically on validation", async () => {
  const formRef = createRef<FormInstance>();
  const renderForm = (username: string) => (
    <Form ref={formRef} model={{ username }} editMode="direct">
      <FormItem field="username" label="Username" required>
        <Input aria-label="dynamic-username" />
      </FormItem>
      <FormItem label="ValidateWarning" validateStatus="warning">
        <Input aria-label="validate-warning" />
        <Input aria-label="control-override" status="info" />
        <Input aria-label="control-reset" status="default" />
      </FormItem>
      <FormItem label="FromGroup" validateStatus="warning">
        <InputGroup status="tertiary">
          <Input aria-label="group-inherited" />
          <Input aria-label="group-override" status="danger" />
        </InputGroup>
      </FormItem>
      <FormItem label="ValidateSuccess" validateStatus="success">
        <Input aria-label="validate-success" />
      </FormItem>
      <FormItem label="ValidateError" validateStatus="danger">
        <Input aria-label="validate-error" />
        <Radio value="a">A</Radio>
        <Checkbox value="a">A</Checkbox>
      </FormItem>
    </Form>
  );

  const view = render(renderForm(""));
  const dynamicInput = screen.getByLabelText("dynamic-username");
  expect(dynamicInput.closest(".c-field-decorator--status-danger")).toBeNull();

  await act(async () => {
    await formRef.current?.validate();
  });
  expect(dynamicInput.closest(".c-field-decorator--status-danger")).toBeTruthy();

  view.rerender(renderForm("Lin"));
  await act(async () => {
    await formRef.current?.validate();
  });
  expect(dynamicInput.closest(".c-field-decorator--status-success")).toBeNull();

  act(() => {
    formRef.current?.clearValidate("username");
  });
  expect(dynamicInput.closest(".c-field-decorator--status-success")).toBeNull();

  const warnInput = screen.getByLabelText("validate-warning");
  expect(warnInput.closest(".c-field-decorator--status-warning")).toBeTruthy();
  expect(warnInput.getAttribute("aria-invalid")).toBeNull();
  expect(screen.getByLabelText("control-override").closest(".c-field-decorator--status-info")).toBeTruthy();
  expect(screen.getByLabelText("control-reset").closest(".c-field-decorator--status-default")).toBeTruthy();
  expect(screen.getByLabelText("group-inherited").closest(".c-field-decorator--status-tertiary")).toBeTruthy();
  expect(screen.getByLabelText("group-override").closest(".c-field-decorator--status-danger")).toBeTruthy();
  expect(screen.getByLabelText("validate-success").closest(".c-field-decorator--status-success")).toBeTruthy();

  const errInput = screen.getByLabelText("validate-error");
  expect(errInput.closest(".c-field-decorator--status-danger")).toBeTruthy();
  expect(errInput.getAttribute("aria-invalid")).toBe("true");
  expect(view.container.querySelector(".c-radio--status-danger")).toBeTruthy();
  expect(view.container.querySelector(".c-checkbox--status-danger")).toBeTruthy();
});

it("omits status modifier on FieldDecorator when unset and applies all SemanticStatus modifiers", () => {
  const plain = render(<FieldDecorator><input aria-label="plain" /></FieldDecorator>);
  expect(plain.container.firstElementChild?.className).not.toContain("--status-");
  plain.unmount();

  for (const status of semanticStatuses) {
    const view = render(<FieldDecorator status={status}><input aria-label={status} /></FieldDecorator>);
    expect(view.container.firstElementChild?.classList.contains(`c-field-decorator--status-${status}`)).toBe(true);
    view.unmount();
  }
});

it("applies direct status prop on standalone wrapper controls outside Form", () => {
  const { container } = render(
    <div>
      <Search status="warning" />
      <AutoComplete status="warning" />
      <PeopleSelect status="warning" />
      <DateRange status="warning" />
      <TimeRange status="warning" />
      <TreeSelect status="warning" />
    </div>,
  );
  expect(container.querySelectorAll(".c-field-decorator--status-warning").length).toBeGreaterThanOrEqual(6);
});

it("isolates outer FormItem status, error, and feedback from popup draft editors unless explicitly set on the control", () => {
  const host = document.createElement("div");
  document.body.appendChild(host);
  try {
    render(
      <Form editMode="click">
        <FormItem label="Input" validateStatus="danger" feedback><Input defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="Textarea" validateStatus="warning" feedback><Textarea defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="InputNumber" validateStatus="danger"><InputNumber defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="InputTag" validateStatus="warning"><InputTag defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="Mention" validateStatus="warning"><Mention defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="AutoComplete" validateStatus="warning"><AutoComplete defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="Select" validateStatus="danger"><Select defaultOpen popupContainer={host} options={[{ label: "A", value: "a" }]} /></FormItem>
        <FormItem label="RadioGroup" validateStatus="danger"><RadioGroup defaultOpen popupContainer={host} options={[{ label: "A", value: "a" }]} /></FormItem>
        <FormItem label="Slider" validateStatus="warning"><Slider defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="Rate" validateStatus="warning"><Rate defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="VerificationCode" validateStatus="danger"><VerificationCode length={4} defaultOpen popupContainer={host} /></FormItem>
        <FormItem label="Color" validateStatus="warning"><Color defaultOpen popupContainer={host} /></FormItem>
      </Form>,
    );

    expect(host.querySelector("[class*='--status-warning'], [class*='--status-danger']")).toBeNull();
    expect(host.querySelector("[class*='--error'], [class*='-error']")).toBeNull();
    expect(host.querySelector("[aria-invalid='true']")).toBeNull();
    expect(host.querySelector(".c-input-feedback")).toBeNull();
  } finally {
    host.remove();
  }
});

it("keeps auto-pass success borders neutral while applying explicit success borders and validating feedback without control loading", async () => {
  const formRef = createRef<FormInstance>();
  let resolveAsync!: () => void;
  const model = { name: "Ada", city: "bj", note: "", explicit: "ok" };
  const view = render(
    <Form ref={formRef} model={model}>
      <FormItem field="name" label="Name" rules={{ required: true, message: "Name required" }} feedback>
        <Input aria-label="auto-input" />
      </FormItem>
      <FormItem field="city" label="City" rules={{ required: true, message: "City required" }} feedback>
        <Select aria-label="auto-select" options={[{ label: "Beijing", value: "bj" }]} />
      </FormItem>
      <FormItem field="note" label="AsyncNote" rules={{
        validator: (_value, callback) => new Promise<void>(resolve => {
          resolveAsync = () => { callback(); resolve(); };
        }),
      }} feedback>
        <Select aria-label="async-select" options={[{ label: "A", value: "a" }]} />
        <Cascader aria-label="async-cascader" options={[{ label: "A", value: "a" }]} />
        <TreeSelect aria-label="async-tree-select" data={[{ key: "a", title: "A" }]} />
      </FormItem>
      <FormItem field="explicit" label="Explicit" validateStatus="success" feedback>
        <Input aria-label="explicit-success" />
      </FormItem>
      <FormItem label="StaticValidating" validateStatus="validating" feedback>
        <Select aria-label="static-validating-select" options={[{ label: "A", value: "a" }]} />
      </FormItem>
    </Form>,
  );

  // Explicit validateStatus="success" applies success border + icon
  const explicitDec = view.getByLabelText("explicit-success").closest(".c-field-decorator")!;
  expect(explicitDec.classList.contains("c-field-decorator--status-success")).toBe(true);
  expect(explicitDec.querySelector(".c-input-feedback--success")).toBeTruthy();

  // Static validateStatus="validating" renders feedback icon without Select loading
  const staticValDec = view.getByLabelText("static-validating-select").closest(".c-field-decorator")!;
  expect(staticValDec.querySelector(".c-input-feedback--validating")).toBeTruthy();
  expect(staticValDec.classList.contains("c-field-decorator--status-danger")).toBe(false);
  expect(view.getByLabelText("static-validating-select").closest(".c-select--loading")).toBeNull();

  // First set danger on note, then start async validation -> border clears and no select/cascader/tree-select loading
  await act(async () => {
    formRef.current?.setFields({ note: { status: "danger", message: "Prior danger" } });
  });
  const asyncSelectDec = view.getByLabelText("async-select").closest(".c-field-decorator")!;
  expect(asyncSelectDec.classList.contains("c-field-decorator--status-danger")).toBe(true);

  let pending!: Promise<unknown>;
  act(() => {
    pending = formRef.current!.validateField(["name", "city", "note"]);
  });

  // Pending async validation clears danger border, shows validating icon, does not trigger loading
  expect(asyncSelectDec.classList.contains("c-field-decorator--status-danger")).toBe(false);
  expect(asyncSelectDec.querySelector(".c-input-feedback--validating")).toBeTruthy();
  expect(view.getByRole("combobox", { name: "async-select" }).closest(".c-select--loading")).toBeNull();
  expect(view.getByRole("combobox", { name: "async-cascader" }).closest(".c-cascader--loading")).toBeNull();
  expect(view.getByRole("combobox", { name: "async-tree-select" }).closest(".c-tree-select--loading")).toBeNull();

  await act(async () => {
    resolveAsync();
    await pending;
  });

  // Auto-validated pass on required Input & Select keeps border neutral while rendering success feedback icon
  const autoInputDec = view.getByLabelText("auto-input").closest(".c-field-decorator")!;
  const autoSelectDec = view.getByLabelText("auto-select").closest(".c-field-decorator")!;
  expect(autoInputDec.classList.contains("c-field-decorator--status-success")).toBe(false);
  expect(autoSelectDec.classList.contains("c-field-decorator--status-success")).toBe(false);
  expect(autoInputDec.querySelector(".c-input-feedback--success")).toBeTruthy();
  expect(autoSelectDec.querySelector(".c-input-feedback--success")).toBeTruthy();

  // Explicit setFields({ status: "success" }) applies success border
  act(() => {
    formRef.current?.setFields({ name: { status: "success" } });
  });
  expect(autoInputDec.classList.contains("c-field-decorator--status-success")).toBe(true);
});

it("propagates danger status and aria-invalid while allowing control status='default' override, and renders InputFeedback across all field controls", () => {
  const view = render(
    <Form>
      <FormItem label="DangerOverride" validateStatus="danger" feedback>
        <Input aria-label="danger-input" />
        <Input aria-label="override-default-input" status="default" />
      </FormItem>
      <FormItem label="AllControls" validateStatus="danger" feedback>
        <Input aria-label="fb-input" />
        <Textarea aria-label="fb-textarea" />
        <InputNumber aria-label="fb-number" />
        <InputTag aria-label="fb-tag" />
        <Select aria-label="fb-select" options={[{ label: "A", value: "a" }]} />
        <Cascader aria-label="fb-cascader" options={[{ label: "A", value: "a" }]} />
        <TreeSelect aria-label="fb-treeselect" data={[{ key: "a", title: "A" }]} />
        <DateField editMode="direct" aria-label="fb-date" />
        <Time editMode="direct" aria-label="fb-time" />
      </FormItem>
    </Form>,
  );

  const dangerInput = view.getByLabelText("danger-input");
  expect(dangerInput.getAttribute("aria-invalid")).toBe("true");
  expect(dangerInput.closest(".c-field-decorator--status-danger")).toBeTruthy();

  const overrideInput = view.getByLabelText("override-default-input");
  expect(overrideInput.getAttribute("aria-invalid")).toBeNull();
  expect(overrideInput.closest(".c-field-decorator--status-danger")).toBeNull();

  const feedbackContainer = view.getByText("AllControls").closest(".c-form-item")!;
  expect(feedbackContainer.querySelectorAll(".c-field-decorator .c-input-feedback--danger")).toHaveLength(9);
});
