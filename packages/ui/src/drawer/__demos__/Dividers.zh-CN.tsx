import { useState } from "react";

export default function Dividers() {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(false);
  const [bottom, setBottom] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>分割线</CButton>
      <CDrawer open={open} onOpenChange={setOpen} title="分割线" topDivider={top} bottomDivider={bottom}>
        <CSpace direction="column">
          <CCheckbox checked={top} onValueChange={value => setTop(value === true)}>top-divider</CCheckbox>
          <CCheckbox checked={bottom} onValueChange={value => setBottom(value === true)}>bottom-divider</CCheckbox>
          <p>分割线默认关闭，可分别开启。</p>
        </CSpace>
      </CDrawer>
    </>
  );
}
