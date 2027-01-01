import { useCallback, useRef, useState } from "react";
import type { DrawerProps } from "@cedar-design/ui-react/drawer";

export default function DrawerGuardProtocol() {
  const [open, setOpen] = useState(false);
  const [allowed, setAllowed] = useState(true);
  const decision = useRef(true);
  function changeAllowed(value: boolean) {
    decision.current = value;
    setAllowed(value);
  }
  const [mode, setMode] = useState("promise");
  const [status, setStatus] = useState("");
  const check = useCallback<NonNullable<DrawerProps["beforeClose"]>>(({ action }, done, { signal }) => {
    setStatus("等待：" + action);
    function wait(complete: (allow: boolean) => void) {
      const timer = setTimeout(() => {
        if (signal.aborted) {
          complete(false);
          return;
        }
        setStatus(decision.current ? "允许" : "阻止");
        complete(decision.current);
      }, 500);
      signal.addEventListener("abort", () => {
        clearTimeout(timer);
        complete(false);
      }, { once: true });
      if (signal.aborted) {
        clearTimeout(timer);
        complete(false);
      }
    }
    if (mode === "done") {
      wait(done);
      return;
    }
    return new Promise<boolean>(wait);
  }, [mode]);
  return (
    <CSpace direction="column" align="stretch">
      <CFormItem layout="vertical" label="允许关闭">
        <CSwitch aria-label="允许关闭" value={allowed} onChange={value => changeAllowed(value === true)} />
      </CFormItem>
      <CFormItem layout="vertical" size="sm" label="mode">
        <CRadioGroup
          value={mode}
          onChange={value => setMode(String(value))}
          aria-label="mode"
          options={[{ value: "promise", label: "Promise" }, { value: "done", label: "done 回调" }]}
          variant="enclosed"
          size="sm"
        />
      </CFormItem>
      <CButton onClick={() => setOpen(true)}>打开</CButton>
      <CDrawer open={open} onOpenChange={setOpen} beforeClose={check} onGuardError={() => setStatus("错误")}>
        <p>关闭前等待片刻。可以关闭开关体验一次拦截，再在抽屉内重新允许关闭并重试。</p>
        <CFormItem layout="vertical" label="允许关闭">
          <CSwitch aria-label="抽屉内允许关闭" value={allowed} onChange={value => changeAllowed(value === true)} />
        </CFormItem>
        <CButton onClick={() => { setOpen(false); setStatus("已直接关闭"); }}>直接关闭</CButton>
        <p role="status">{status}</p>
      </CDrawer>
      <p role="status">{status}</p>
    </CSpace>
  );
}
