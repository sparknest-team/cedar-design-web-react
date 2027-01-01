import { useCallback, useRef, useState } from "react";
import type { PopconfirmProps } from "@cedar-design/ui-react/popconfirm";

export default function PopconfirmGuard() {
  const [open, setOpen] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const allowedRef = useRef(false);
  const [mode, setMode] = useState("promise");
  const [status, setStatus] = useState("");
  const check = useCallback<NonNullable<PopconfirmProps["beforeConfirm"]>>(({ action }, done, { signal }) => {
    setStatus("Waiting: " + action);
    function decide(finish: (value: boolean) => void) {
      const timer = window.setTimeout(() => {
        signal.removeEventListener("abort", abort);
        setStatus(allowedRef.current ? "Allowed" : "Rejected");
        finish(allowedRef.current);
      }, 500);
      function abort() {
        window.clearTimeout(timer);
        finish(false);
      }
      if (signal.aborted) abort();
      else signal.addEventListener("abort", abort, { once: true });
    }
    if (mode === "done") {
      decide(done);
      return;
    }
    return new Promise<boolean>(decide);
  }, [mode]);

  return (
    <CSpace direction="column" align="stretch">
      <CSwitch aria-label="Allow confirmation" value={allowed} onChange={value => {
        allowedRef.current = value === true;
        setAllowed(allowedRef.current);
      }} />
      <CFormItem layout="vertical" size="sm" label="mode">
        <CRadioGroup aria-label="mode" value={mode} onChange={value => setMode(String(value))}
          options={[{ label: "Promise", value: "promise" }, { label: "done callback", value: "done" }]}
          variant="enclosed" size="sm" />
      </CFormItem>
      <CButton onClick={() => setOpen(true)}>Open</CButton>
      <CPopconfirm open={open} onOpenChange={setOpen} beforeConfirm={check} onGuardError={() => setStatus("Error")}>
        <CButton onClick={() => setOpen(true)}>Confirm action</CButton>
      </CPopconfirm>
      <p role="status">{status}</p>
    </CSpace>
  );
}
