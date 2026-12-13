import { useCallback, useRef, useState } from "react";
import type { DrawerBeforeClose } from "@cedar-design/ui-react/drawer";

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
  const check = useCallback<DrawerBeforeClose>(({ action }, done, { signal }) => {
    setStatus("等待：" + action);
    function wait(complete: (allow: boolean) => void) {
      const timer = setTimeout(() => {
        setStatus(decision.current ? "允许" : "阻止");
        complete(decision.current);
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
  }, [mode]);
  return (
    <CSpace direction="column" align="stretch">
      <CForm.Item layout="vertical" label="允许关闭">
        <CSwitch aria-label="允许关闭" value={allowed} onValueChange={value => changeAllowed(value === true)} />
      </CForm.Item>
      <CForm.Item layout="vertical" size="sm" label="mode">
        <CRadio.Group value={mode} onValueChange={value => setMode(String(value))} aria-label="mode"
          options={[{ value: "promise", label: "Promise" }, { value: "done", label: "done 回调" }]}
          variant="enclosed" size="sm" />
      </CForm.Item>
      <CButton onClick={() => setOpen(true)}>打开</CButton>
      <CDrawer open={open} onOpenChange={setOpen} beforeClose={check} onGuardError={() => setStatus("错误")}>
        <p>关闭守卫会短暂等待。先关闭开关以拒绝关闭，再在抽屉中打开开关重试。</p>
        <CForm.Item layout="vertical" label="允许关闭">
          <CSwitch aria-label="在抽屉中允许关闭" value={allowed} onValueChange={value => changeAllowed(value === true)} />
        </CForm.Item>
        <CButton onClick={() => { setOpen(false); setStatus("已直接关闭"); }}>直接关闭</CButton>
        <p role="status">{status}</p>
      </CDrawer>
      <p role="status">{status}</p>
    </CSpace>
  );
}
