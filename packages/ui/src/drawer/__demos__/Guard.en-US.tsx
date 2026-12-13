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
    setStatus("Waiting: " + action);
    function wait(complete: (allow: boolean) => void) {
      const timer = setTimeout(() => {
        setStatus(decision.current ? "Allowed" : "Rejected");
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
      <CForm.Item layout="vertical" label="Allow closing">
        <CSwitch aria-label="Allow closing" value={allowed} onValueChange={value => changeAllowed(value === true)} />
      </CForm.Item>
      <CForm.Item layout="vertical" size="sm" label="mode">
        <CRadio.Group value={mode} onValueChange={value => setMode(String(value))} aria-label="mode"
          options={[{ value: "promise", label: "Promise" }, { value: "done", label: "done callback" }]}
          variant="enclosed" size="sm" />
      </CForm.Item>
      <CButton onClick={() => setOpen(true)}>Open</CButton>
      <CDrawer open={open} onOpenChange={setOpen} beforeClose={check} onGuardError={() => setStatus("Error")}>
        <p>The guard waits briefly before closing. Turn off the switch to reject once, then enable it here and retry.</p>
        <CForm.Item layout="vertical" label="Allow closing">
          <CSwitch aria-label="Allow closing inside drawer" value={allowed} onValueChange={value => changeAllowed(value === true)} />
        </CForm.Item>
        <CButton onClick={() => { setOpen(false); setStatus("Closed directly"); }}>Close directly</CButton>
        <p role="status">{status}</p>
      </CDrawer>
      <p role="status">{status}</p>
    </CSpace>
  );
}
