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
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>自定义宽度</h4>
        <CSpace>
          <CButton status="primary" onClick={() => setSmallOpen(true)}>小抽屉</CButton>
          <CButton status="primary" onClick={() => setMediumOpen(true)}>中抽屉</CButton>
          <CButton status="primary" onClick={() => setLargeOpen(true)}>大抽屉</CButton>
        </CSpace>
        <CDrawer open={smallOpen} onOpenChange={setSmallOpen} title="标题" width={280} unmountOnClose>
          <div>可以根据场景自定义抽屉正文，点击确认按钮后将立即关闭。</div>
        </CDrawer>
        <CDrawer open={mediumOpen} onOpenChange={setMediumOpen} title="标题" width={420} unmountOnClose>
          <div>可以根据场景自定义抽屉正文，点击确认按钮后将立即关闭。</div>
        </CDrawer>
        <CDrawer open={largeOpen} onOpenChange={setLargeOpen} title="标题" width={640} unmountOnClose>
          <div>可以根据场景自定义抽屉正文，点击确认按钮后将立即关闭。</div>
        </CDrawer>
      </section>
      <section data-comparison-scene="location">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>抽屉位置</h4>
        <CRadioGroup value={position} onValueChange={value => setPosition(value as DrawerPlacement)} aria-label="抽屉位置">
          <CRadio value="top">上</CRadio>
          <CRadio value="right">右</CRadio>
          <CRadio value="bottom">下</CRadio>
          <CRadio value="left">左</CRadio>
        </CRadioGroup>
        <div style={{ marginTop: 20 }}>
          <CButton status="primary" onClick={() => setLocationOpen(true)}>打开抽屉</CButton>
        </div>
        <CDrawer
          open={locationOpen}
          onOpenChange={setLocationOpen}
          title="标题"
          width={340}
          height={340}
          placement={position}
          unmountOnClose
        >
          <div>可以根据场景自定义抽屉正文，点击确认按钮后将立即关闭。</div>
        </CDrawer>
      </section>
    </div>
  );
}
