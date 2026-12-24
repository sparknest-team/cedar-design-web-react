import { useState } from "react";
import type { DialogBeforeClose } from "@cedar-design/ui-react/dialog";

const beforeClose: DialogBeforeClose = (_payload, done, { signal }) => {
  const timer = setTimeout(done, 1000);
  signal.addEventListener("abort", () => clearTimeout(timer), { once: true });
};

const buttonLoadingClose: DialogBeforeClose = (payload, done, context) => {
  if (payload.action !== "confirm") {
    done();
    return;
  }
  return beforeClose(payload, done, context);
};

export default function AsyncClose() {
  const [asyncOpen, setAsyncOpen] = useState(false);
  const [loadingOpen, setLoadingOpen] = useState(false);

  return (
    <>
      <CSpace>
        <CButton onClick={() => setAsyncOpen(true)}>异步关闭</CButton>
        <CButton onClick={() => setLoadingOpen(true)}>按钮加载</CButton>
      </CSpace>
      <CDialog
        open={asyncOpen}
        onOpenChange={setAsyncOpen}
        title="异步关闭"
        message="所有操作都等待异步任务完成。"
        beforeClose={beforeClose}
      />
      <CDialog
        open={loadingOpen}
        onOpenChange={setLoadingOpen}
        title="按钮加载"
        message="任务运行期间，确认按钮显示加载状态。"
        beforeClose={buttonLoadingClose}
      />
    </>
  );
}
