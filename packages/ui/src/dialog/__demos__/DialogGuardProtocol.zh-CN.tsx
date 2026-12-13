import { useCallback, useState } from "react";
import type { DialogBeforeClose } from "@cedar-design/ui-react/dialog";

export default function DialogGuardProtocol() {
  const [open, setOpen] = useState(false);
  const [allowed, setAllowed] = useState(false);
  const [mode, setMode] = useState("promise");
  const [status, setStatus] = useState("");
  const check = useCallback<DialogBeforeClose>(({ action }, done, { signal }) => {
    setStatus("等待：" + action);
    function wait(complete: (allow: boolean) => void) {
      const timer = setTimeout(() => {
        setStatus(allowed ? "允许" : "阻止");
        complete(allowed);
      }, 500);
      signal.addEventListener("abort", () => {
        clearTimeout(timer);
        complete(false);
      }, { once: true });
    }
    if (mode === "done") {
      wait(done);
      return;
    }
    return new Promise<boolean>(wait);
  }, [allowed, mode]);
  return (
    <CSpace direction="column" align="stretch">
      <CSwitch aria-label="允许关闭" value={allowed} onValueChange={value => setAllowed(value === true)} />
      <CForm.Item layout="vertical" size="sm" label="mode">
        <CRadio.Group value={mode} onValueChange={value => setMode(String(value))} aria-label="mode"
          options={[{ value: "promise", label: "Promise" }, { value: "done", label: "done 回调" }]}
          variant="enclosed" size="sm" />
      </CForm.Item>
      <CButton onClick={() => setOpen(true)}>打开</CButton>
      <CDialog open={open} onOpenChange={setOpen} beforeClose={check} onGuardError={() => setStatus("错误")}>
        <span>通过 beforeClose 关闭</span>
      </CDialog>
      <p role="status">{status}</p>
    </CSpace>
  );
}
