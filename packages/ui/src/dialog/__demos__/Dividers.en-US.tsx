import { useState } from "react";

export default function Dividers() {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(false);
  const [bottom, setBottom] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>Dividers</CButton>
      <CDialog open={open} onOpenChange={setOpen} title="Dividers" topDivider={top} bottomDivider={bottom}>
        <CSpace direction="column">
          <CCheckbox checked={top} onValueChange={value => setTop(value === true)}>top-divider</CCheckbox>
          <CCheckbox checked={bottom} onValueChange={value => setBottom(value === true)}>bottom-divider</CCheckbox>
          <p>Dividers are off by default and can be enabled independently.</p>
        </CSpace>
      </CDialog>
    </>
  );
}
