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
        <CButton onClick={() => setAsyncOpen(true)}>Async Close</CButton>
        <CButton onClick={() => setLoadingOpen(true)}>Button Loading</CButton>
      </CSpace>
      <CDialog
        open={asyncOpen}
        onOpenChange={setAsyncOpen}
        title="Async Close"
        message="Every action waits for the asynchronous task to finish."
        beforeClose={beforeClose}
      />
      <CDialog
        open={loadingOpen}
        onOpenChange={setLoadingOpen}
        title="Button Loading"
        message="The confirm button displays loading while the task is running."
        beforeClose={buttonLoadingClose}
      />
    </>
  );
}
