import {act,cleanup,fireEvent,render} from "@testing-library/react";
import {afterEach,expect,it} from "vitest";
import {FormFieldContext} from "../../form/context";
import {InputGroupContext} from "../../input/context";
import Cascader, {cascaderProps} from "../index";

afterEach(cleanup);

it("inherits group and form settings and applies explicit overrides to the combobox",()=>{
  const field=(override:boolean)=><FormFieldContext.Provider value={{size:"lg", invalid:true, labelId:"region-label"}}>
    <label id="region-label">Region</label>
    <InputGroupContext.Provider value={{variant:"filled",disabled:true}}>
      <Cascader hint placeholder="Pick a region" filterable options={[{value:"e",label:"East"}]}
        {...(override?{disabled:false,error:false,size:"sm" as const}: {})}/>
    </InputGroupContext.Provider>
  </FormFieldContext.Provider>;
  const view=render(field(false));
  const input=view.getByRole("combobox",{name:"Region"}) as HTMLInputElement;
  const shell=input.closest(".c-field-decorator")!;
  expect(input.disabled).toBe(true);
  expect(input.getAttribute("aria-invalid")).toBe("true");
  expect(shell.classList.contains("c-field-decorator--size-lg")).toBe(true);
  expect(shell.classList.contains("c-field-decorator--variant-filled")).toBe(true);
  expect(shell.querySelector("label")).toBeNull();
  view.rerender(field(true));
  expect(input.disabled).toBe(false);
  expect(input.hasAttribute("aria-invalid")).toBe(false);
  expect(shell.classList.contains("c-field-decorator--size-sm")).toBe(true);
});

it("floats the field hint on focus and keeps the open button in line loading mode",()=>{
  const view=render(<Cascader hint placeholder="Destination" loading loadingMode="line"
    textColor="purple" focusColor="teal" blurColor="gray" textAlign="right"/>);
  const field=view.getByRole("combobox",{name:"Destination"});
  const shell=field.closest<HTMLElement>(".c-field-decorator")!;
  expect(shell.style.textAlign).toBe("right");
  expect(shell.style.getPropertyValue("--c-field-custom-focus")).toBe("teal");
  expect(shell.querySelector(".c-field-decorator__loading-line")).toBeTruthy();
  const trigger=shell.querySelector<HTMLButtonElement>("[data-field-open-trigger]")!;
  expect(trigger.disabled).toBe(false);
  act(()=>field.focus());
  expect(shell.classList.contains("c-field-decorator--floating")).toBe(true);
  fireEvent.blur(field);
  expect(shell.classList.contains("c-field-decorator--floating")).toBe(false);
  fireEvent.click(trigger);
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(view.getByRole("status")).toBeTruthy();
});

it("preserves the native invalid state on the named control in both direct modes",()=>{
  for(const filterable of [true,false]) {
    const view=render(<Cascader filterable={filterable} error aria-invalid="grammar" aria-label="District"/>);
    expect(view.getByRole("combobox",{name:"District"}).getAttribute("aria-invalid")).toBe("grammar");
    view.unmount();
  }
});

it("keeps the floating hint opt-in within an input group", () => {
  expect(cascaderProps.hint.default).toBe(false);
  const field = (hint?: boolean) => <InputGroupContext.Provider value={{hint:true}}>
    <Cascader hint={hint} filterable placeholder="Region" aria-label="Region" />
  </InputGroupContext.Provider>;
  const view = render(field());
  const input = view.getByRole("combobox", {name:"Region"});
  const decorator = input.closest(".c-field-decorator");
  act(() => input.focus());
  expect(decorator?.querySelector("label")).toBeNull();
  view.rerender(field(true));
  expect(decorator?.classList.contains("c-field-decorator--floating")).toBe(true);
});
