import {cleanup, fireEvent, render} from "@testing-library/react";
import {afterEach, expect, it, vi} from "vitest";
import {TableColumnHeaderAction} from "../TableColumnHeaderAction";
afterEach(cleanup);
it("opens without sorting the header and forwards a selected freeze command", async () => {
  const sort = vi.fn(), freeze = vi.fn();
  const view = render(<div onClick={sort}><TableColumnHeaderAction column={{title:"Quantity", fixed:"left"}}
    actions={["freeze-left","freeze-right"]} onInsert={vi.fn()} onFreeze={freeze} onUnfreeze={vi.fn()}
    onEdit={vi.fn()} onDelete={vi.fn()}/></div>);
  fireEvent.click(view.getByRole("button",{name:"Quantity 列操作"}));
  expect(sort).not.toHaveBeenCalled();
  fireEvent.click(await view.findByText("冻结到右侧"));
  expect(freeze).toHaveBeenCalledWith("right");
});
