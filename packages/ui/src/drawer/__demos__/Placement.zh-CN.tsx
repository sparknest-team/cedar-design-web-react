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
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>尺寸</h4>
        <CSpace>
          <CButton status="primary" onClick={() => show(280)}>小抽屉</CButton>
          <CButton status="primary" onClick={() => show(420)}>中抽屉</CButton>
          <CButton status="primary" onClick={() => show(640)}>大抽屉</CButton>
        </CSpace>
      </section>
      <section data-comparison-scene="location">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>位置</h4>
        <CRadio.Group value={side} onValueChange={value => setSide(value as DrawerPlacement)} aria-label="抽屉位置">
          <CRadio value="top">上</CRadio>
          <CRadio value="right">右</CRadio>
          <CRadio value="bottom">下</CRadio>
          <CRadio value="left">左</CRadio>
        </CRadio.Group>
        <div style={{ marginTop: 20 }}><CButton status="primary" onClick={() => show(340, true)}>打开抽屉</CButton></div>
      </section>
      <CDrawer open={open} onOpenChange={setOpen} title="标题" width={size} height={chooseSide ? 340 : undefined} placement={chooseSide ? side : "right"} unmountOnClose>
        <div>可以根据场景自定义抽屉正文，点击确认按钮后将立即关闭。</div>
      </CDrawer>
    </div>
  );
}
