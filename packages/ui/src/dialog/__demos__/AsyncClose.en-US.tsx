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
        <CButton onClick={() => show(true)}>Async Close</CButton>
        <CButton onClick={() => show(false)}>Button Loading</CButton>
      </CSpace>
      <CDialog open={open} onOpenChange={setOpen} beforeClose={allActions ? wait : waitOnConfirm}
        title={allActions ? "Async Close" : "Button Loading"}
        message={allActions ? "Every action waits for the asynchronous task to finish." : "The confirm button displays loading while the task is running."} />
    </>
  );
}
