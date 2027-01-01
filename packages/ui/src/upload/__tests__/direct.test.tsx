import {act,cleanup,createEvent,fireEvent,render,waitFor} from "@testing-library/react";
import {createRef} from "react";
import {afterEach,expect,it,vi} from "vitest";
import {Upload,type UploadInstance} from "../index";
afterEach(cleanup);

it("cancels disabled download activation and restores the original link in read-only mode", () => {
  const item = {uid: "report", name: "report.txt", url: "data:text/plain,report", status: "success", percent: 100} as const;
  const activation = vi.fn();
  const view = render(<div onClick={event => activation(event.defaultPrevented)}>
    <Upload editMode="direct" defaultValue={[item]} showDownloadButton readOnly />
  </div>);
  const link = view.getByRole("link");
  expect(link.getAttribute("href")).toBe(item.url);
  expect(link.getAttribute("download")).toBe(item.name);
  view.rerender(<div onClick={event => activation(event.defaultPrevented)}>
    <Upload editMode="direct" defaultValue={[item]} showDownloadButton readOnly disabled />
  </div>);
  expect(view.getByRole("link")).toBe(link);
  expect(link.hasAttribute("href")).toBe(false);
  expect(link.getAttribute("aria-disabled")).toBe("true");
  expect(link.tabIndex).toBe(-1);
  const click = createEvent.click(link);
  fireEvent(link, click);
  expect(click.defaultPrevented).toBe(true);
  expect(activation).toHaveBeenCalledExactlyOnceWith(true);
  view.rerender(<div onClick={event => activation(event.defaultPrevented)}>
    <Upload editMode="direct" defaultValue={[item]} showDownloadButton readOnly />
  </div>);
  expect(view.getByRole("link")).toBe(link);
  expect(link.getAttribute("href")).toBe(item.url);
  expect(link.getAttribute("download")).toBe(item.name);
  expect(link.tabIndex).toBe(0);
});

it("cancels all queued automatic uploads without blocking the next selection", async () => {
  const ref = createRef<UploadInstance>();
  const uploads: string[] = [];
  const view = render(<Upload ref={ref} editMode="direct" multiple resolveType="file"
    request={async file => { uploads.push(file.name!); }}
    onRead={file => { if (file.name === "hold.txt") ref.current!.abort(); }} />);
  const input = view.container.querySelector<HTMLInputElement>('input[type="file"]')!;
  await act(async () => {
    fireEvent.change(input, { target: { files: [new File(["a"], "hold.txt"), new File(["b"], "also-hold.txt")] } });
  });
  expect(uploads).toEqual([]);
  expect(ref.current!.getFiles("ready").map(file => file.name)).toEqual(["hold.txt", "also-hold.txt"]);

  await act(async () => {
    fireEvent.change(input, { target: { files: [new File(["c"], "next.txt")] } });
  });
  expect(uploads).toEqual(["next.txt"]);
  await act(async () => { await ref.current!.submit(ref.current!.getFiles("ready")[0]); });
  expect(uploads).toEqual(["next.txt", "hold.txt"]);
});

it("adds a native selection, releases capacity after removal and invokes the chooser guard once",async()=>{
  const ref=createRef<UploadInstance>(),choose=vi.fn(()=>true);
  const view=render(<Upload ref={ref} resolveType="file" accept=".pdf" maxFiles={1} beforeChoose={choose} aria-label="Receipts"/>);
  const input=view.container.querySelector("input")!;
  vi.spyOn(input,"click").mockImplementation(()=>{});
  await act(async()=>{fireEvent.click(view.container.querySelector(".c-upload__trigger")!);});
  expect(choose).toHaveBeenCalledOnce();
  fireEvent.change(input,{target:{files:[new File(["ok"],"bill.pdf")]}});
  await view.findByText("bill.pdf");
  expect(view.container.querySelector(".c-upload__trigger")).toBeNull();
  expect(ref.current?.getFiles("ready")).toHaveLength(1);
  fireEvent.click(view.container.querySelector(".c-upload__action")!);
  await waitFor(()=>expect(view.queryByText("bill.pdf")).toBeNull());
  expect(view.container.querySelector(".c-upload__trigger")).toBeTruthy();
});

it("provides a one-file chooser on replacement and restores directory selection on the next ordinary pick",async()=>{
  const ref=createRef<UploadInstance>(),item={uid:"1",name:"old",status:"success" as const,percent:100};
  const view=render(<Upload directory multiple ref={ref} defaultValue={[item]}/>);
  const input=view.container.querySelector("input")!;
  vi.spyOn(input,"click").mockImplementation(()=>{});
  await ref.current!.replace(item);
  expect(input.multiple).toBe(false);
  expect(input.hasAttribute("webkitdirectory")).toBe(false);
  fireEvent(input,new Event("cancel"));
  await ref.current!.chooseFile();
  expect(input.multiple).toBe(true);
  expect(input.hasAttribute("webkitdirectory")).toBe(true);
});

it.each(["disabled", "readOnly"] as const)("leaves native drops unclaimed when %s", async state => {
  const beforeAdd = vi.fn((files:File[]) => files);
  const view = render(<Upload draggable {...{[state]:true}} beforeAdd={beforeAdd} resolveType="file" />);
  const trigger = view.container.querySelector(".c-upload__trigger")!;
  const file = new File(["content"], "note.txt");
  expect(fireEvent.drop(trigger, {dataTransfer:{files:[file]}})).toBe(true);
  await Promise.resolve();
  expect(beforeAdd).not.toHaveBeenCalled();
  view.rerender(<Upload draggable beforeAdd={beforeAdd} resolveType="file" />);
  expect(fireEvent.drop(trigger, {dataTransfer:{files:[file]}})).toBe(false);
  await view.findByText("note.txt");
});

it.each(["chooser", "drop"])("validates %s files before passing the accepted subset to beforeAdd", async source => {
  const pdf = new File(["pdf"], "invoice.pdf", {type: "application/pdf"});
  const text = new File(["notes"], "notes.txt", {type: "text/plain"});
  const beforeRead = vi.fn();
  const beforeAdd = vi.fn(async (files: File[]) => files);
  const rejected = vi.fn();
  const view = render(<Upload accept="application/pdf" draggable multiple autoUpload={false}
    resolveType="file" beforeAdd={beforeAdd} beforeRead={beforeRead} onRejected={rejected}/>);
  if (source === "chooser") {
    fireEvent.change(view.container.querySelector('input[type="file"]')!, {target: {files: [text, pdf]}});
  } else {
    fireEvent.drop(view.container.querySelector(".c-upload__trigger")!, {dataTransfer: {files: [text, pdf]}});
  }
  await view.findByText("invoice.pdf");
  expect(beforeAdd).toHaveBeenCalledExactlyOnceWith([pdf]);
  expect(beforeRead).toHaveBeenCalledExactlyOnceWith(pdf);
  expect(rejected).toHaveBeenCalledExactlyOnceWith([{file: text, reason: "accept"}]);
});

it("reports the initial accept rejection alongside an asynchronous beforeAdd error", async () => {
  const pdf = new File(["pdf"], "invoice.pdf", {type: "application/pdf"});
  const text = new File(["notes"], "notes.txt", {type: "text/plain"});
  const rejected = vi.fn();
  const view = render(<Upload accept=".pdf" draggable multiple autoUpload={false} resolveType="file"
    beforeAdd={async () => { throw new Error("Approval unavailable"); }} onRejected={rejected}/>);
  fireEvent.drop(view.container.querySelector(".c-upload__trigger")!, {dataTransfer: {files: [text, pdf]}});
  await waitFor(() => expect(rejected).toHaveBeenCalledExactlyOnceWith([
    {file: text, reason: "accept"}, {file: pdf, reason: "before-add"},
  ]));
  expect(view.queryByText("invoice.pdf")).toBeNull();
});
