import {cleanup, fireEvent, render} from "@testing-library/react";
import {createRef} from "react";
import {afterEach, expect, it, vi} from "vitest";
import {TableColumnManager, type TableColumnManagerInstance} from "../TableColumnManager";

afterEach(cleanup);
it("rebuilds an uncontrolled result from the live transfer selection and column registry", () => {
  const ref = createRef<TableColumnManagerInstance>(), change = vi.fn();
  const valueChange = vi.fn(() => ref.current!.getResult());
  const registryColumns = [{dataIndex:"qty",title:"Quantity",width:128}];
  const view = render(<TableColumnManager inline ref={ref} defaultValue={[{dataIndex:"id"}]}
    options={[{dataIndex:"id",title:"ID"},...registryColumns]} registryColumns={registryColumns}
    onValueChange={valueChange} onChange={change}/>);
  fireEvent.click(view.getByRole("checkbox",{name:"Quantity"}));
  expect(valueChange).toHaveBeenCalledExactlyOnceWith([{dataIndex:"id"},{dataIndex:"qty"}]);
  expect(change).toHaveBeenCalledWith([{dataIndex:"id"},{dataIndex:"qty"}]);
  expect(valueChange.mock.invocationCallOrder[0]).toBeLessThan(change.mock.invocationCallOrder[0]);
  expect(valueChange.mock.results[0].value?.columns[1]).toMatchObject(registryColumns[0]);
  expect(ref.current!.getResult().columns[1]).toMatchObject(registryColumns[0]);
});

it("preserves selected widths, reads the controlled result, and keeps the last externally accepted configuration", () => {
  const ref = createRef<TableColumnManagerInstance>();
  const report = vi.fn(() => ref.current!.getResult());
  const options = [{dataIndex:"id",title:"ID"}, {dataIndex:"qty",title:"Quantity"}];
  const initial = [{dataIndex:"id",title:"Renamed ID",width:88}];
  const props = {inline:true,ref,options,onValueChange:report};
  const view = render(<TableColumnManager {...props} value={initial}/>);
  fireEvent.click(view.getByRole("checkbox",{name:"Quantity"}));
  expect(report).toHaveBeenCalledExactlyOnceWith([...initial,{dataIndex:"qty"}]);
  expect(report.mock.results[0].value?.columns).toMatchObject([{dataIndex:"id",width:88}]);
  const accepted = [{dataIndex:"qty",fixed:"right" as const,width:128}];
  view.rerender(<TableColumnManager {...props} value={accepted}/>);
  view.rerender(<TableColumnManager {...props}/>);
  expect(ref.current!.getResult().columns).toMatchObject(accepted);
  expect(report).toHaveBeenCalledOnce();
});

it("reads current controlled columns and resets the baseline through a retained manager ref", () => {
  const ref = createRef<TableColumnManagerInstance>();
  const insertAt = { dataIndex: "id", side: "left" as const };
  const id = { dataIndex: "id", title: "Order number" };
  const status = { dataIndex: "status", title: "Current status", width: 120 };
  const carrier = { dataIndex: "carrier", title: "Carrier" };
  const view = render(<TableColumnManager ref={ref} inline insertAt={insertAt} value={[id]}
    columns={[id]} options={[id]} />);
  const api = ref.current!;
  const { getResult, resetInitialKeys } = api;
  view.rerender(<TableColumnManager ref={ref} inline insertAt={insertAt} value={[id, status]}
    columns={[id]} options={[id, status]} registryColumns={[status]} />);
  expect(getResult().columns.map(column => column.dataIndex)).toEqual(["status", "id"]);
  expect(getResult().columns[0]).toMatchObject(status);
  resetInitialKeys();
  view.rerender(<TableColumnManager ref={ref} inline insertAt={insertAt} value={[id, status, carrier]}
    columns={[id, status]} options={[id, status, carrier]} />);
  expect(getResult().columns.map(column => column.dataIndex)).toEqual(["carrier", "id", "status"]);
  expect(ref.current).toBe(api);
});
