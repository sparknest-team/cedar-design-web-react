import { useState } from "react";

export default function Height() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CButton onClick={() => setOpen(true)}>Open Long Content Dialog</CButton>
      <CDialog open={open} onOpenChange={setOpen} title="Long Content" bodyStyle={{ maxHeight: "50vh", overflowY: "auto" }}>
        {Array.from({ length: 12 }, (_, index) => (
          <p key={index}>{index + 1}. Long dialog content remains scrollable while the title and actions stay visible.</p>
        ))}
      </CDialog>
    </>
  );
}
