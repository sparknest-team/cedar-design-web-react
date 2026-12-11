import { useState } from "react";

import type { DrawerPlacement } from "@cedar-design/ui-react/drawer";

export default function Placement() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState(340);
  const [side, setSide] = useState<DrawerPlacement>("right");
  const [chooseSide, setChooseSide] = useState(false);
  function show(width: number, useSide = false) {
    setSize(width);
    setChooseSide(useSide);
    setOpen(true);
  }
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="size">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Size</h4>
        <CSpace>
          <CButton status="primary" onClick={() => show(280)}>sm Drawer</CButton>
          <CButton status="primary" onClick={() => show(420)}>md Drawer</CButton>
          <CButton status="primary" onClick={() => show(640)}>lg Drawer</CButton>
        </CSpace>
      </section>
      <section data-comparison-scene="location">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Location</h4>
        <CRadio.Group value={side} onValueChange={value => setSide(value as DrawerPlacement)} aria-label="Placement">
          <CRadio value="top">Top</CRadio>
          <CRadio value="right">Right</CRadio>
          <CRadio value="bottom">Bottom</CRadio>
          <CRadio value="left">Left</CRadio>
        </CRadio.Group>
        <div style={{ marginTop: 20 }}><CButton status="primary" onClick={() => show(340, true)}>Open Drawer</CButton></div>
      </section>
      <CDrawer open={open} onOpenChange={setOpen} title="Title" width={size} height={chooseSide ? 340 : undefined} placement={chooseSide ? side : "right"} unmountOnClose>
        <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
      </CDrawer>
    </div>
  );
}
