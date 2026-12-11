import {expect, it, vi} from "vitest";
import {flatten, type TreeFieldNames, type TreeNodeData} from "../../tree/model";
import {resolveSelection} from "../selection";

function index(data: TreeNodeData[], names: TreeFieldNames = {}) {
  return new Map(flatten(data, names, true, true, false).map(row => [row.key,row]));
}
it("resolves mapped labels and keeps numeric and string keys distinct, including zero", () => {
  const fieldNames = {value:"id", label:"name", children:"nodes"};
  const rows = index([{id:0,name:12,nodes:[{id:"0",name:"Room"}]}],fieldNames);
  expect(resolveSelection([0,"0"],rows,{multiple:true,fieldNames}).labels).toEqual([
    {value:0,label:12},{value:"0",label:"Room"},
  ]);
  expect(resolveSelection(["",0,"0"],rows,{fieldNames}).keys).toEqual([0]);
  expect(resolveSelection(["",0],rows,{fieldNames,emptyValues:[0]}).keys).toEqual([""]);
});
it("updates a fallback with live data and retains a previous label when the node disappears", () => {
  const fallbackOption = vi.fn(() => ({name:"Pending"})), options = {fieldNames:{label:"name"},fallbackOption};
  const missing = resolveSelection("dock",index([]),options);
  expect(missing.labels[0].label).toBe("Pending");
  const rows = index([{value:"dock",name:"West dock"}],options.fieldNames);
  const loaded = resolveSelection("dock",rows,options,missing.labels);
  expect(loaded.labels[0].label).toBe("West dock");
  expect(fallbackOption).toHaveBeenCalledTimes(1);
  expect(resolveSelection("dock",index([]),{},loaded.labels).labels).toEqual(loaded.labels);
  expect(resolveSelection({value:"dock",label:"Custom"},rows,options).labels[0].label).toBe("Custom");
  const hidden = resolveSelection("dock",index([]),{fallbackOption:false});
  expect(hidden.keys).toEqual(["dock"]);
  expect(hidden.labels).toEqual([]);
});
it("keeps disabled tags on clear and uses the tree cascade when a checked branch is removed", () => {
  const rows = index([{value:"p",children:[{value:"a"},{value:"b",disableCheckbox:true}]},{value:"x",selectable:false}]);
  const checked = resolveSelection(["p","a","b"],rows,{treeCheckable:true});
  expect(checked.clearKeys()).toEqual(["b"]);
  expect(checked.removeKey("p")).toEqual(["b"]);
  expect(checked.removeKey("b")).toEqual(checked.keys);
  expect(resolveSelection(checked.keys,rows,{treeCheckable:true,treeCheckStrictly:true}).removeKey("p")).toEqual(["a","b"]);
  expect(resolveSelection(["x","a"],rows,{multiple:true}).clearKeys()).toEqual(["x"]);
});
