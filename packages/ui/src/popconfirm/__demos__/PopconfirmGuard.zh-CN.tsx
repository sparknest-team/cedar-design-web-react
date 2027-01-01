import { useCallback, useRef, useState } from "react";
import type { PopconfirmProps } from "@cedar-design/ui-react/popconfirm";

export default function PopconfirmGuard() {
  const [open, setOpen] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const allowedRef = useRef(false);
  const [mode, setMode] = useState("promise");
  const [status, setStatus] = useState("");
  const check = useCallback<NonNullable<PopconfirmProps["beforeConfirm"]>>(({ action }, done, { signal }) => {
    setStatus("等待：" + action);
    function decide(finish: (value: boolean) => void) {
      const timer = window.setTimeout(() => {
        signal.removeEventListener("abort", abort);
        setStatus(allowedRef.current ? "允许" : "阻止");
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
      <CSwitch aria-label="允许确认" value={allowed} onChange={value => {
        allowedRef.current = value === true;
        setAllowed(allowedRef.current);
      }} />
      <CFormItem layout="vertical" size="sm" label="mode">
        <CRadioGroup aria-label="mode" value={mode} onChange={value => setMode(String(value))}
          options={[{ label: "Promise", value: "promise" }, { label: "done 回调", value: "done" }]}
          variant="enclosed" size="sm" />
      </CFormItem>
      <CButton onClick={() => setOpen(true)}>打开</CButton>
      <CPopconfirm open={open} onOpenChange={setOpen} beforeConfirm={check} onGuardError={() => setStatus("错误")}>
        <CButton onClick={() => setOpen(true)}>确认操作</CButton>
      </CPopconfirm>
      <p role="status">{status}</p>
    </CSpace>
  );
}
