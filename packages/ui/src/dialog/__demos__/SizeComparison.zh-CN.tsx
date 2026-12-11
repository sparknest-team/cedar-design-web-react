import { useState } from "react";

const sizes = [
  { label: "小对话框", width: 400 },
  { label: "中对话框", width: undefined },
  { label: "大对话框", width: 720 },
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
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>宽度</h4>
        <CSpace>
          {sizes.map((size, i) => <CButton key={size.label} onClick={() => show(i)}>{size.label}</CButton>)}
        </CSpace>
      </section>
      <section data-comparison-scene="fullscreen">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>全屏</h4>
        <CButton onClick={() => show(3)}>打开对话框</CButton>
      </section>
      <CDialog open={open} onOpenChange={setOpen} width={selected?.width}
        fullscreen={!selected} title={selected?.label ?? "标题"}>
        <div>可以根据场景自定义对话框正文，点击确认按钮后将立即关闭。</div>
      </CDialog>
    </div>
  );
}
