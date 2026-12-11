import { useId, useRef, useState } from "react";
import type { NavMenuInstance, NavMenuOption } from "@cedar-design/ui-react/nav-menu";

const options: NavMenuOption[] = [
  { key: 0, label: "Any" },
  { key: "design", label: "Design resources" },
];

export default function PanelContentLifetime() {
  const switchId = useId();
  const menu = useRef<NavMenuInstance>(null);
  const [unmountOnClose, setUnmountOnClose] = useState(false);

  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CSpace wrap>
        <label htmlFor={switchId}>Unmount on close</label>
        <CSwitch
          id={switchId}
          value={unmountOnClose}
          onValueChange={(next) => setUnmountOnClose(Boolean(next))}
        />
        <CButton onClick={() => menu.current?.close()}>Close current panel</CButton>
      </CSpace>
      <CNavMenu ref={menu} aria-label="Panel state menu" mode="horizontal">
        <CNavMenuItem
          label="Draft form"
          unmountOnClose={unmountOnClose}
          content={({ close }) => (
            <CSpace direction="column" style={{ width: "100%" }}>
              <CInput
                defaultValue=""
                placeholder="Enter text, close, then reopen to see the draft."
                aria-label="Panel draft"
              />
              <CButton onClick={close}>Close and return to trigger</CButton>
            </CSpace>
          )}
        />
        <CNavMenuItem label="Category" options={options} />
      </CNavMenu>
      <p style={{ margin: 0 }}>
        The panel keeps its draft by default. Enable unmount on close to recreate it next time. Closing leaves applied filters unchanged.
      </p>
    </CSpace>
  );
}
