import { cleanup, fireEvent, render, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ColumnTransfer } from "../ColumnTransfer";
import type { ColumnManagerItem } from "../types";

afterEach(cleanup);
const catalog = [{key:"order", title:"Order", children:[{dataIndex:"id", title:"ID"}, {dataIndex:"qty", title:"Quantity"}]}];
const items: ColumnManagerItem[] = [{dataIndex:"id",width:102},{dataIndex:"remote",title:"Offline",width:192,fixed:"right"}];

it("moves a column into the fixed partition without assigning its width or title to its neighbor", () => {
  const change = vi.fn();
  const view = render(<ColumnTransfer catalog={catalog} items={items} onChange={change}/>);
  const region = view.getAllByRole("region")[1];
  const rows = region.querySelectorAll(".c-transfer-list-item");
  fireEvent.dragStart(rows[0].querySelector("[draggable]")!);
  fireEvent.dragOver(rows[1]);
  fireEvent.drop(rows[1]);
  expect(change).toHaveBeenCalledWith([items[1],{dataIndex:"id",width:102,fixed:"right"}]);
  expect(items[0].fixed).toBeUndefined();
});

it("keeps a missing column editable and preserves its width when the user renames it", () => {
  const change = vi.fn(), fallback = vi.fn(() => ({dataIndex:"remote",title:"Remote default"}));
  const view = render(<ColumnTransfer catalog={catalog} items={items} fallbackItem={fallback} onChange={change}/>);
  expect(fallback).toHaveBeenCalledWith("remote");
  const region = view.getAllByRole("region")[1];
  const row = within(region).getByText("Offline").closest<HTMLElement>(".c-transfer-list-item")!;
  fireEvent.click(within(row).getByRole("button"));
  fireEvent.click(view.getByText("重命名"));
  const input = within(view.getByRole("dialog")).getByRole("textbox");
  fireEvent.change(input,{target:{value:"Receipt"}});
  fireEvent.keyDown(input,{key:"Enter"});
  expect(change).toHaveBeenCalledWith([items[0],{...items[1],title:"Receipt"}]);
});
