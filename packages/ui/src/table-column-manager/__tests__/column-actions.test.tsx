import {act, cleanup, renderHook} from "@testing-library/react";
import {afterEach, expect, it} from "vitest";
import {useTableColumnManager} from "../use-table-column-manager";
import type {ManagedTableColumn} from "../types";
afterEach(cleanup);
const defaults: ManagedTableColumn[] = [{title:"Shipping",children:[
  {dataIndex:"order",title:"Order",fixed:"left",manager:{required:true}},
  {dataIndex:"tracking",title:"Tracking",fixed:"left",width:180,render:() => <i>Tracking</i>},
]}];
const definitions = [{dataIndex:"carrier",title:"Carrier"}];
function setup() {
  return renderHook(() => useTableColumnManager({defaultColumns:defaults,columnDefinitions:definitions})).result;
}

it("re-inserts a hidden registered column beside the anchor with its renderer and fixed side", () => {
  const manager = setup();
  act(() => {manager.current.removeColumn("tracking"); manager.current.removeColumn("order");});
  expect(manager.current.getInsertableItems().map(item => item.dataIndex)).toEqual(["carrier","tracking"]);
  act(() => manager.current.insertColumns({dataIndex:"order",side:"right",insertKeys:["tracking","tracking","order"]}));
  const children = manager.current.columns[0].children!;
  expect(children.map(col => col.dataIndex)).toEqual(["order","tracking"]);
  expect(children[1]).toMatchObject({width:180, fixed:"left", render:defaults[0].children![1].render});
  expect(manager.current.state.items).toEqual([{dataIndex:"order",fixed:"left"},{dataIndex:"tracking",fixed:"left"}]);
});

it("preserves a user width across adjacent edits and freezes batched before the next render", () => {
  const manager = setup();
  act(() => manager.current.handleColumnResize("tracking",205));
  act(() => {
    manager.current.applyEdit({dataIndex:"tracking",groupTitle:"Delivery",columnTitle:"Parcel"});
    manager.current.freezeColumn("tracking","right");
    manager.current.insertColumns({dataIndex:"tracking",side:"left",insertKeys:["carrier"]});
  });
  expect(manager.current.getEditInitialValues("tracking")).toEqual({dataIndex:"tracking",groupTitle:"Delivery",columnTitle:"Parcel"});
  expect(manager.current.state.items).toEqual([{dataIndex:"order",fixed:"left"},
    {dataIndex:"carrier",fixed:"right"},{dataIndex:"tracking",title:"Parcel",fixed:"right",width:205}]);
});
