import {act, cleanup, fireEvent, render, waitFor} from "@testing-library/react";
import {createRef} from "react";
import {afterEach, expect, it, vi} from "vitest";
import {TreeSelect, type TreeSelectInstance, type TreeSelectTriggerOptions} from "../index";

afterEach(cleanup);
const data = [{value:"one", label:"First depot"},{value:"two",label:"Second depot"}];

it("keeps popup ownership at the field and applies sizing, placement, dismissal and unmount options", () => {
  const target = document.body.appendChild(document.createElement("div"));
  const callback = vi.fn();
  const rect = vi.spyOn(HTMLElement.prototype,"getBoundingClientRect").mockImplementation(function(this:HTMLElement) {
    return new DOMRect(0,0,this.classList.contains("c-tree-select") ? 210 : 32,30);
  });
  try {
    const options = {open:true, disabled:false, popupContainer:target, onOpenChange:callback,
      placement:"top-end",autoFitPosition:false,autoFitPopupWidth:true, popupClass:"depot-surface",
      popupStyle:{width:"18em"}, unmountOnClose:true, duration:0, escToClose:false} as unknown as TreeSelectTriggerOptions;
    const view = render(<TreeSelect data={data} triggerProps={options} popupContainer={false} readOnly/>);
    const field = view.getByRole("combobox");
    fireEvent.click(field);
    expect(document.querySelector(".depot-surface")).toBeNull();
    view.rerender(<TreeSelect data={data} triggerProps={options} popupContainer={false}/>);
    fireEvent.click(field);
    const popup = view.container.querySelector<HTMLElement>(".depot-surface")!;
    expect(target.childElementCount).toBe(0);
    expect(popup.dataset.placement).toBe("top-end");
    expect(popup.style.width).toBe("210px");
    fireEvent.keyDown(field,{key:"Escape"});
    expect(field.getAttribute("aria-expanded")).toBe("true");
    view.rerender(<TreeSelect data={data} triggerProps={{...options,autoFitPopupWidth:false}} popupContainer={target}/>);
    expect(target.querySelector<HTMLElement>(".depot-surface")?.style.width).toBe("18em");
    fireEvent.click(field);
    expect(target.querySelector(".depot-surface")).toBeNull();
    expect(callback).not.toHaveBeenCalled();
  } finally { rect.mockRestore(); cleanup(); target.remove(); }
});

it("opens only from the icon or keyboard while allowing text filtering", async () => {
  const view = render(<TreeSelect data={data} filterable openTriggerTarget="icon" placeholder="Find depot" triggerProps={{trigger:"contextMenu"}}/>);
  const field = view.getByRole("combobox");
  fireEvent.click(field);
  fireEvent.change(field,{target:{value:"Second"}});
  expect(field.getAttribute("aria-expanded")).toBe("false");
  const arrow = view.getByRole("button",{name:"Find depot"});
  fireEvent.click(arrow);
  await view.findByText("Second depot");
  expect(view.queryByText("First depot")).toBeNull();
  expect(document.activeElement).toBe(field);
  fireEvent.click(arrow);
  expect(field.getAttribute("aria-expanded")).toBe("false");
  fireEvent.keyDown(field,{key:"ArrowDown"});
  expect(field.getAttribute("aria-expanded")).toBe("true");
});

it("binds form naming, instance focus and keyboard selection to a custom reference", async () => {
  const ref = createRef<TreeSelectInstance>();
  const view = render(<TreeSelect ref={ref} aria-label="Delivery depot" data={data}
    renderTrigger={({text,triggerProps}) => <button type="button" {...triggerProps}>{text || "Choose"}</button>}/>);
  const trigger = view.getByRole("combobox",{name:"Delivery depot"});
  act(() => ref.current?.focus());
  expect(document.activeElement).toBe(trigger);
  fireEvent.keyDown(trigger,{key:"ArrowDown"});
  await waitFor(() => expect(trigger.hasAttribute("aria-controls")).toBe(true));
  fireEvent.keyDown(trigger,{key:"End"});
  fireEvent.keyDown(trigger,{key:"Enter"});
  expect(trigger.textContent).toBe("Second depot");
  expect(trigger.hasAttribute("aria-activedescendant")).toBe(false);
});
