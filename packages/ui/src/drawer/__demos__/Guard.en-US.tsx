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
    setStatus("Waiting: " + action);
    function wait(complete: (allow: boolean) => void) {
      const timer = setTimeout(() => {
        if (signal.aborted) {
          complete(false);
          return;
        }
        setStatus(decision.current ? "Allowed" : "Rejected");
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
      <CFormItem layout="vertical" label="Allow closing">
        <CSwitch aria-label="Allow closing" value={allowed} onChange={value => changeAllowed(value === true)} />
      </CFormItem>
      <CFormItem layout="vertical" size="sm" label="mode">
        <CRadioGroup
          value={mode}
          onChange={value => setMode(String(value))}
          aria-label="mode"
          options={[{ value: "promise", label: "Promise" }, { value: "done", label: "done callback" }]}
          variant="enclosed"
          size="sm"
        />
      </CFormItem>
      <CButton onClick={() => setOpen(true)}>Open</CButton>
      <CDrawer open={open} onOpenChange={setOpen} beforeClose={check} onGuardError={() => setStatus("Error")}>
        <p>The guard waits briefly before closing. Turn off the switch to reject once, then enable it here and retry.</p>
        <CFormItem layout="vertical" label="Allow closing">
          <CSwitch aria-label="Allow closing inside drawer" value={allowed} onChange={value => changeAllowed(value === true)} />
        </CFormItem>
        <CButton onClick={() => { setOpen(false); setStatus("Closed directly"); }}>Close directly</CButton>
        <p role="status">{status}</p>
      </CDrawer>
      <p role="status">{status}</p>
    </CSpace>
  );
}
