import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, onTestFinished, expect, it, vi } from "vitest";
import { ConfigProvider } from "../../config-provider";
import Descriptions, { descriptionsProps, type DescriptionsLayout } from "..";

afterEach(cleanup);
const records = [{label:"A",value:"a"}, {label:"B",value:"b",span:2}, {label:"C",value:"c",span:15}];
it.each(["horizontal","vertical","inline-horizontal","inline-vertical","inline-auto"] as DescriptionsLayout[])(
  "preserves source indices when %s regroups",layout=>{
    const element=(column:number)=><Descriptions data={records} column={column} layout={layout}
      renderValue={({index,data})=><b>{index}{data.value as string}</b>}/>;
    const view=render(element(3));
    view.rerender(element(2));
    expect(Array.from(view.container.querySelectorAll("b"),n=>n.textContent)).toEqual(["0a","1b","2c"]);
    expect(screen.getAllByRole("row")).toHaveLength(layout==="inline-auto" ? 1 : layout==="vertical" ? 6 : 3);
  });
it("fills the final cell and clamps oversized spans in both orientations",()=>{
  const view=render(<Descriptions data={records} column={3} title="Records"/>);
  expect(screen.getByRole("table",{name:"Records"})).toBeTruthy();
  expect(screen.getAllByRole("rowheader")).toHaveLength(3);
  expect(screen.getAllByRole("cell").map(c=>c.getAttribute("colspan"))).toEqual(["1","3","5"]);
  view.rerender(<Descriptions data={records.slice(0,1)} column={3} layout="vertical"/>);
  expect(screen.getByRole("columnheader").getAttribute("colspan")).toBe("3");
  expect(screen.getByRole("cell").getAttribute("colspan")).toBe("3");
});
it("prefers declarative children in fragments and names the table from its visible title",()=>{
  const make=(label?:string)=><Descriptions data={records} ariaLabel={label} title={<b>Delivery</b>}>
    <><Descriptions.DescriptionsItem label={<em>Status</em>}>Ready</Descriptions.DescriptionsItem></>
  </Descriptions>;
  const view=render(make());
  expect(screen.getByRole("table",{name:"Delivery"}).getAttribute("aria-labelledby")).toBeTruthy();
  expect(screen.getByRole("rowheader",{name:"Status"})).toBeTruthy();
  expect(screen.getByRole("cell",{name:"Ready"})).toBeTruthy();
  view.rerender(make("Shipment"));
  expect(screen.getByRole("table",{name:"Shipment"}).hasAttribute("aria-labelledby")).toBe(false);
});
it("falls back to three columns for an invalid breakpoint value",()=>{
  render(<Descriptions column={{xs:0}} data={[{label:"A",value:"a",span:-4}]}/>);
  expect(screen.getByRole("cell").getAttribute("colspan")).toBe("5");
  expect(descriptionsProps.column.validator({xs:1,md:Infinity})).toBe(false);
});

it("subscribes when a scalar becomes responsive, regroups on resize and releases listeners",()=>{
  let width=600;
  const listeners=new Set<()=>void>();
  vi.stubGlobal("matchMedia",(query:string)=>({
    matches: width >= Number(query.match(/\d+/)?.[0]),
    addEventListener: (_:string, notify:()=>void)=>listeners.add(notify),
    removeEventListener: (_:string, notify:()=>void)=>listeners.delete(notify),
  }));
  try {
    const view=render(<Descriptions column={2} data={records}/>);
    expect(listeners.size).toBe(0);
    view.rerender(<Descriptions column={{xs:1,md:3}} data={records}/>);
    expect(screen.getAllByRole("row")).toHaveLength(3);
    act(()=>{width=990; for(const notify of [...listeners]) notify();});
    expect(screen.getAllByRole("row")).toHaveLength(2);
    view.unmount();
    expect(listeners.size).toBe(0);
  } finally { vi.unstubAllGlobals(); }
});

it("updates configured labels and spans for retained JSX without changing explicit values", () => {
  const Item = Descriptions.DescriptionsItem;
  Descriptions.setPropsDefaults({column:3, layout:"vertical"});
  Item.setPropsDefaults({span:2,label:"Owner"});
  onTestFinished(() => {
    Descriptions.setPropsDefaults({column:undefined,layout:undefined});
    Item.setPropsDefaults({span:undefined,label:undefined});
  });
  const items = <><Item>Sam</Item><Item span={1} label="Status">Ready</Item></>;
  const view = render(<Descriptions>{items}</Descriptions>);
  expect(screen.getByRole("columnheader",{name:"Owner"}).getAttribute("colspan")).toBe("2");
  expect(screen.getByRole("columnheader",{name:"Status"}).getAttribute("colspan")).toBe("1");
  Item.setPropsDefaults({span:1,label:"Reviewer"});
  view.rerender(<Descriptions column={2}>{items}</Descriptions>);
  expect(screen.getByRole("columnheader",{name:"Reviewer"}).getAttribute("colspan")).toBe("1");
  expect(screen.getByRole("columnheader",{name:"Status"}).getAttribute("colspan")).toBe("1");
});

it("updates the full Descriptions namespace when the nearest provider changes", () => {
  const draw = (prefixCls: string) => <ConfigProvider prefixCls={prefixCls} size="sm">
    <Descriptions title={<b>Delivery</b>} data={records} bordered tableLayout="fixed" />
  </ConfigProvider>;
  const view = render(draw("warehouse"));
  const table = screen.getByRole("table", { name: "Delivery" });
  const firstLabel = screen.getByRole("rowheader", { name: "A" });
  expect(table.className).toBe("warehouse-descriptions-table");
  expect(firstLabel.classList.contains("warehouse-descriptions-item-label-block")).toBe(true);
  view.rerender(draw("dispatch"));
  expect(screen.getByRole("table", { name: "Delivery" })).toBe(table);
  expect(screen.getByRole("rowheader", { name: "A" })).toBe(firstLabel);
  expect(table.className).toBe("dispatch-descriptions-table");
  expect(firstLabel.classList.contains("dispatch-descriptions-item-label-block")).toBe(true);
  const root = table.closest(".dispatch-descriptions")!;
  for (const part of ["size-sm", "border", "table-layout-fixed", "layout-horizontal"]) {
    expect(root.classList.contains("dispatch-descriptions-" + part)).toBe(true);
  }
});
