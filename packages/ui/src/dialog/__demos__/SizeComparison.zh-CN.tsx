import { useState } from "react";

export default function SizeComparison() {
  const [smallOpen, setSmallOpen] = useState(false);
  const [mediumOpen, setMediumOpen] = useState(false);
  const [largeOpen, setLargeOpen] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="width">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>对话框宽度</h4>
        <CSpace>
          <CButton onClick={() => setSmallOpen(true)}>小对话框</CButton>
          <CButton onClick={() => setMediumOpen(true)}>中对话框</CButton>
          <CButton onClick={() => setLargeOpen(true)}>大对话框</CButton>
        </CSpace>
        <CDialog open={smallOpen} onOpenChange={setSmallOpen} width={400} title="小对话框">
          <div>可以根据场景自定义对话框正文，点击确认按钮后将立即关闭。</div>
        </CDialog>
        <CDialog open={mediumOpen} onOpenChange={setMediumOpen} title="中对话框">
          <div>可以根据场景自定义对话框正文，点击确认按钮后将立即关闭。</div>
        </CDialog>
        <CDialog open={largeOpen} onOpenChange={setLargeOpen} width={720} title="大对话框">
          <div>可以根据场景自定义对话框正文，点击确认按钮后将立即关闭。</div>
        </CDialog>
      </section>
      <section data-comparison-scene="fullscreen">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>全屏</h4>
        <CButton onClick={() => setFullscreenOpen(true)}>打开对话框</CButton>
        <CDialog open={fullscreenOpen} onOpenChange={setFullscreenOpen} fullscreen title="标题">
          <div>可以根据场景自定义对话框正文，点击确认按钮后将立即关闭。</div>
        </CDialog>
      </section>
    </div>
  );
}
