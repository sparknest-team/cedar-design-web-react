import {createRef} from "react";
import {act,cleanup,fireEvent,render,renderHook} from "@testing-library/react";
import {afterEach,expect,it,vi} from "vitest";
import {Upload,useUploader,type UploadFileItem,type UploadInstance} from "..";

afterEach(cleanup);
const raw=new File(["invoice"],"invoice.txt");
const invoice:UploadFileItem={uid:"a",name:raw.name,file:raw,status:"ready",percent:0};
const receipt={...invoice,uid:"b",name:"receipt.txt"};
function deferred<T>() {
  let resolve!:(result:T)=>void;
  let reject!:(reason:Error)=>void;
  const promise=new Promise<T>((yes,no)=>{resolve=yes;reject=no;});
  return {promise,resolve,reject};
}
it.each(["beforeChoose","beforeAdd","beforeRead","beforeUpload","beforeRemove"] as const)(
  "shows a pending indicator during %s and clears it on rejection",async hookName=>{
    const ref=createRef<UploadInstance>();
    const gate=deferred<never>(), hook=vi.fn(()=>gate.promise);
    const view=render(<Upload ref={ref} {...{[hookName]:hook}} autoUpload={false}
      defaultValue={[invoice]} request={async()=>undefined}/>);
    await act(async()=>{
      if(hookName==="beforeChoose")fireEvent.click(view.container.querySelector(".c-upload__trigger")!);
      else if(hookName==="beforeRemove")void ref.current!.remove(invoice);
      else if(hookName==="beforeUpload")void ref.current!.submit(invoice);
      else fireEvent.change(view.container.querySelector("input")!,{target:{files:[raw]}});
    });
    expect(hook).toHaveBeenCalledOnce();
    expect(view.getByRole("group").getAttribute("aria-busy")).toBe("true");
    expect(view.container.querySelector(".c-pending-feedback")).toBeTruthy();
    await act(async()=>gate.reject(new Error("canceled")));
    expect(view.getByRole("group").hasAttribute("aria-busy")).toBe(false);
    expect(view.container.querySelector(".c-pending-feedback")).toBeNull();
  },
);
it("keeps concurrent guards independent and ignores a late completion after reset",async()=>{
  const a=deferred<boolean>(), b=deferred<boolean>(), c=deferred<boolean>();
  const beforeRemove=vi.fn().mockReturnValueOnce(a.promise).mockReturnValueOnce(b.promise).mockReturnValueOnce(c.promise);
  const ref=createRef<UploadInstance>();
  const view=render(<Upload ref={ref} value={[invoice,receipt]} beforeRemove={beforeRemove}/>);
  await act(async()=>{void ref.current!.remove(invoice);void ref.current!.remove(receipt);});
  await act(async()=>a.resolve(false));
  expect(view.getByRole("group").getAttribute("aria-busy")).toBe("true");
  await act(async()=>ref.current!.reset());
  expect(view.getByRole("group").hasAttribute("aria-busy")).toBe(false);
  await act(async()=>{void ref.current!.remove(invoice);});
  expect(beforeRemove).toHaveBeenCalledTimes(3);
  await act(async()=>b.resolve(false));
  expect(view.getByRole("group").getAttribute("aria-busy")).toBe("true");
  await act(async()=>c.resolve(false));
  expect(view.container.querySelector(".c-pending-feedback")).toBeNull();
});

it.each(["file", "url"] as const)("gives a replacement %s its own removal confirmation", async identity => {
  const oldRemoval = deferred<boolean>();
  const newRemoval = deferred<boolean>();
  const update = vi.fn(), removed = vi.fn();
  const beforeRemove = vi.fn().mockReturnValueOnce(oldRemoval.promise).mockReturnValueOnce(newRemoval.promise);
  const previous = identity === "file" ? invoice : { ...invoice, file: undefined, url: "/draft.txt" };
  const replacement = identity === "file"
    ? { ...previous, file: new File(["signed"], "signed.txt"), name: "signed.txt" }
    : { ...previous, url: "/signed.txt", name: "signed.txt" };
  const ref = createRef<UploadInstance>();
  const tree = (file: UploadFileItem) => <Upload ref={ref} value={[file]}
    beforeRemove={beforeRemove} onChange={update} onRemove={removed} />;
  const view = render(tree(previous));

  await act(async () => { void ref.current!.remove(previous); });
  view.rerender(tree(replacement));
  await act(async () => { void ref.current!.remove(replacement); });
  expect(beforeRemove.mock.calls.map(([file]) => file)).toEqual([previous, replacement]);

  await act(async () => oldRemoval.resolve(true));
  expect(update).not.toHaveBeenCalled();
  expect(removed).not.toHaveBeenCalled();
  expect(ref.current!.getFiles()).toEqual([replacement]);
  await act(async () => { void ref.current!.remove(replacement); });
  expect(beforeRemove).toHaveBeenCalledTimes(2);

  await act(async () => newRemoval.resolve(true));
  expect(update).toHaveBeenCalledExactlyOnceWith([], expect.objectContaining({ uid: replacement.uid, status: "removed" }));
  expect(removed).toHaveBeenCalledExactlyOnceWith(replacement);
});

it("tracks a queued thumbnail for editor confirmation without marking the upload as guard-busy",async()=>{
  const thumbnail=deferred<string>();
  const {result}=renderHook(()=>useUploader({autoUpload:false,createThumbnailUrl:()=>thumbnail.promise}));
  let work!:Promise<void>;
  await act(async()=>{work=result.current.addFiles([raw]);});
  expect(result.current.editorPending).toBe(true);
  expect(result.current.guardPending).toBe(false);
  await act(async()=>{thumbnail.resolve("/receipt");await work;});
  expect(result.current.editorPending).toBe(false);
  expect(result.current.getFiles()[0].url).toBe("/receipt");
});
