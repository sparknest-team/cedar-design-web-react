import { useState } from "react";

const sizes = [
  { label: "Small Dialog", width: 400 },
  { label: "Medium Dialog", width: undefined },
  { label: "Large Dialog", width: 720 },
];

export default function SizeComparison() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const selected = sizes[index];
  function show(next: number) {
    setIndex(next);
    setOpen(true);
  }
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="width">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Width</h4>
        <CSpace>
          {sizes.map((size, i) => <CButton key={size.label} onClick={() => show(i)}>{size.label}</CButton>)}
        </CSpace>
      </section>
      <section data-comparison-scene="fullscreen">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Fullscreen</h4>
        <CButton onClick={() => show(3)}>Open Dialog</CButton>
      </section>
      <CDialog open={open} onOpenChange={setOpen} width={selected?.width}
        fullscreen={!selected} title={selected?.label ?? "Title"}>
        <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
      </CDialog>
    </div>
  );
}
