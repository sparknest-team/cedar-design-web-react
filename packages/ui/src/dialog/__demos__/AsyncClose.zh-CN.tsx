import { useState } from "react";
import type { DialogBeforeClose } from "@cedar-design/ui-react/dialog";

const wait: DialogBeforeClose = (_payload, done, { signal }) => {
  const timer = setTimeout(done, 1000);
  signal.addEventListener("abort", () => clearTimeout(timer), { once: true });
};
const waitOnConfirm: DialogBeforeClose = (payload, done, context) => {
  if (payload.action === "confirm") return wait(payload, done, context);
  done();
};

export default function AsyncClose() {
  const [open, setOpen] = useState(false);
  const [allActions, setAllActions] = useState(true);
  function show(all: boolean) {
    setAllActions(all);
    setOpen(true);
  }
  return (
    <>
      <CSpace>
        <CButton onClick={() => show(true)}>异步关闭</CButton>
        <CButton onClick={() => show(false)}>按钮加载</CButton>
      </CSpace>
      <CDialog open={open} onOpenChange={setOpen} beforeClose={allActions ? wait : waitOnConfirm}
        title={allActions ? "异步关闭" : "按钮加载"}
        message={allActions ? "所有操作都等待异步任务完成。" : "任务运行期间，确认按钮显示加载状态。"} />
    </>
  );
}
