import { useState } from "react";

export default function Dividers() {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(false);
  const [bottom, setBottom] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>分割线</CButton>
      <CDialog open={open} onOpenChange={setOpen} title="分割线" topDivider={top} bottomDivider={bottom}>
        <CSpace direction="column">
          <CCheckbox checked={top} onValueChange={value => setTop(value === true)}>顶部分割线（topDivider）</CCheckbox>
          <CCheckbox checked={bottom} onValueChange={value => setBottom(value === true)}>底部分割线（bottomDivider）</CCheckbox>
          <p>分割线默认关闭，可分别开启。</p>
        </CSpace>
      </CDialog>
    </>
  );
}
