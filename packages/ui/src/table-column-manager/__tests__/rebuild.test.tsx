import { expect, it } from "vitest";
import type { TableColumnData } from "../../table/types";
import { buildColumnsResult, flattenTableColumns } from "../utils";

it("replaces a React header renderer for an explicit title and retains the cell renderer and original definition", () => {
  const slots = {title:() => <strong>Code</strong>, cell:() => <span>Value</span>};
  const source:TableColumnData = {dataIndex:"sku", slots, titleSlotName:"oldTitle", _realWidth:400, width:100};
  const result = buildColumnsResult({
    catalog:[{dataIndex:"sku", title:"Code"}], columns:[source], items:[{dataIndex:"sku", title:"Product code"}],
  });
  const [rebuilt] = result.columns;
  expect(rebuilt.title).toBe("Product code");
  expect(rebuilt.slots?.title).toBeUndefined();
  expect(rebuilt.slots?.cell).toBe(slots.cell);
  expect(rebuilt.titleSlotName).toBeUndefined();
  expect(rebuilt.width).toBe(100);
  expect(rebuilt._realWidth).toBeUndefined();
  expect(source.slots).toBe(slots);
  expect(source.slots?.title).toBeTypeOf("function");
  expect(source._realWidth).toBe(400);
});

it("inserts a registered column inside the anchor group and preserves its React renderer", () => {
  const render = () => <span>Quantity</span>;
  const columns = [{title:"Order",children:[{dataIndex:"id"},{dataIndex:"price"}]}];
  const result = buildColumnsResult({
    columns, registryColumns:[{dataIndex:"qty",width:88,render}], catalog:[],
    items:["id","price","qty"].map(dataIndex=>({dataIndex})), prevKeys:["id","price"],
    insertAt:{dataIndex:"price",side:"left"},
  });
  expect(result.columns).toHaveLength(1);
  expect(result.columns[0].title).toBe("Order");
  const leaves = flattenTableColumns(result.columns);
  expect(leaves.map(column=>column.dataIndex)).toEqual(["id","qty","price"]);
  expect(leaves[1]).toMatchObject({width:88, render});
  expect(columns[0].children).toHaveLength(2);
});
