import { useState } from "react";
import type { DrawerPlacement } from "@cedar-design/ui-react/drawer";

export default function Placement() {
  const [smallOpen, setSmallOpen] = useState(false);
  const [mediumOpen, setMediumOpen] = useState(false);
  const [largeOpen, setLargeOpen] = useState(false);
  const [locationOpen, setLocationOpen] = useState(false);
  const [position, setPosition] = useState<DrawerPlacement>("right");

  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="size">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Size</h4>
        <CSpace>
          <CButton status="primary" onClick={() => setSmallOpen(true)}>sm Drawer</CButton>
          <CButton status="primary" onClick={() => setMediumOpen(true)}>md Drawer</CButton>
          <CButton status="primary" onClick={() => setLargeOpen(true)}>lg Drawer</CButton>
        </CSpace>
        <CDrawer open={smallOpen} onOpenChange={setSmallOpen} title="Title" width={280} unmountOnClose>
          <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
        </CDrawer>
        <CDrawer open={mediumOpen} onOpenChange={setMediumOpen} title="Title" width={420} unmountOnClose>
          <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
        </CDrawer>
        <CDrawer open={largeOpen} onOpenChange={setLargeOpen} title="Title" width={640} unmountOnClose>
          <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
        </CDrawer>
      </section>
      <section data-comparison-scene="location">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Location</h4>
        <CRadioGroup value={position} onValueChange={value => setPosition(value as DrawerPlacement)} aria-label="Location">
          <CRadio value="top">Top</CRadio>
          <CRadio value="right">Right</CRadio>
          <CRadio value="bottom">Bottom</CRadio>
          <CRadio value="left">Left</CRadio>
        </CRadioGroup>
        <div style={{ marginTop: 20 }}>
          <CButton status="primary" onClick={() => setLocationOpen(true)}>Open Drawer</CButton>
        </div>
        <CDrawer
          open={locationOpen}
          onOpenChange={setLocationOpen}
          title="Title"
          width={340}
          height={340}
          placement={position}
          unmountOnClose
        >
          <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
        </CDrawer>
      </section>
    </div>
  );
}
