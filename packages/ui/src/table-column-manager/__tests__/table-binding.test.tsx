import {cleanup, fireEvent, render, waitFor, within} from "@testing-library/react";
import {afterEach, expect, it} from "vitest";
import {Table} from "../../table/Table";
import {TableColumnManager} from "../TableColumnManager";
import {useTableColumnManager} from "../use-table-column-manager";
afterEach(cleanup);
const defaults = [{dataIndex:"id",title:"Order"}];
const definitions = [{dataIndex:"carrier",title:"Carrier"}];
const rows = [{key:"o1",id:"R42",carrier:"City Express"}];
function Orders() {
  const manager = useTableColumnManager({defaultColumns:defaults,columnDefinitions:definitions});
  return <>
    <Table columns={manager.columns} data={rows} pagination={false}
      renderActions={({column,dataIndex}) => <manager.HeaderAction column={column} {...manager.columnActions(dataIndex)}/>}/>
    <TableColumnManager {...manager.managerProps}/>
  </>;
}

it("inserts from a real table header and edits the resulting grouped header without losing its cell", async () => {
  const view = render(<Orders/>);
  const cell = () => view.getByRole("table").querySelector<HTMLTableCellElement>('td[data-column-key="carrier"]');
  fireEvent.click(view.getByRole("button",{name:"Order 列操作"}));
  fireEvent.click(await view.findByText("向右插入列"));
  const insert = within(await view.findByRole("dialog",{name:"向右插入列"}));
  fireEvent.click(insert.getByRole("checkbox",{name:"Carrier"}));
  expect(cell()).toBeNull();
  fireEvent.click(insert.getByRole("button",{name:"确定"}));
  await waitFor(() => expect(cell()?.textContent).toBe("City Express"));
  fireEvent.click(view.getByRole("button",{name:"Carrier 列操作"}));
  fireEvent.click(await view.findByText("编辑列"));
  const edit = within(await view.findByRole("dialog",{name:"编辑列"}));
  fireEvent.change(edit.getByRole("textbox",{name:"一级分组标题"}),{target:{value:"Shipment"}});
  fireEvent.change(edit.getByRole("textbox",{name:"列名称"}),{target:{value:"Courier"}});
  fireEvent.click(edit.getByRole("button",{name:"确定"}));
  const table = within(view.getByRole("table"));
  await table.findByRole("columnheader",{name:/Shipment/});
  expect(table.getByRole("button",{name:"Courier 列操作"})).toBeTruthy();
  expect(cell()?.textContent).toBe("City Express");
});

it("discards canceled insert and edit drafts without changing the table", async () => {
  const view = render(<Orders/>);
  async function action(name:string) {
    fireEvent.click(view.getByRole("button",{name:"Order 列操作"}));
    fireEvent.click(await view.findByText(name));
    return within(await view.findByRole("dialog",{name}));
  }
  const first = await action("向左插入列");
  fireEvent.click(first.getByRole("checkbox",{name:"Carrier"}));
  fireEvent.click(first.getByRole("button",{name:"取消"}));
  await waitFor(() => expect(view.queryByRole("dialog")).toBeNull());
  const again = await action("向左插入列");
  expect((again.getByRole("checkbox",{name:"Carrier"}) as HTMLInputElement).checked).toBe(false);
  fireEvent.click(again.getByRole("button",{name:"取消"}));
  await waitFor(() => expect(view.queryByRole("dialog")).toBeNull());
  const edit = await action("编辑列");
  fireEvent.change(edit.getByRole("textbox",{name:"列名称"}),{target:{value:"Draft name"}});
  fireEvent.click(edit.getByRole("button",{name:"取消"}));
  await waitFor(() => expect(view.queryByRole("dialog")).toBeNull());
  const table = within(view.getByRole("table"));
  expect(table.getByRole("button",{name:"Order 列操作"})).toBeTruthy();
  expect(table.queryByText("Carrier")).toBeNull();
  expect(table.queryByText("Draft name")).toBeNull();
});
