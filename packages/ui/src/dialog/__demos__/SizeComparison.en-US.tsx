import { useState } from "react";

export default function SizeComparison() {
  const [smallOpen, setSmallOpen] = useState(false);
  const [mediumOpen, setMediumOpen] = useState(false);
  const [largeOpen, setLargeOpen] = useState(false);
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section data-comparison-scene="width">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Width</h4>
        <CSpace>
          <CButton onClick={() => setSmallOpen(true)}>Small Dialog</CButton>
          <CButton onClick={() => setMediumOpen(true)}>Medium Dialog</CButton>
          <CButton onClick={() => setLargeOpen(true)}>Large Dialog</CButton>
        </CSpace>
        <CDialog open={smallOpen} onOpenChange={setSmallOpen} width={400} title="Small Dialog">
          <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
        </CDialog>
        <CDialog open={mediumOpen} onOpenChange={setMediumOpen} title="Medium Dialog">
          <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
        </CDialog>
        <CDialog open={largeOpen} onOpenChange={setLargeOpen} width={720} title="Large Dialog">
          <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
        </CDialog>
      </section>
      <section data-comparison-scene="fullscreen">
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>Fullscreen</h4>
        <CButton onClick={() => setFullscreenOpen(true)}>Open Dialog</CButton>
        <CDialog open={fullscreenOpen} onOpenChange={setFullscreenOpen} fullscreen title="Title">
          <div>You can customize modal body text by the current situation. This modal will be closed immediately once you press the OK button.</div>
        </CDialog>
      </section>
    </div>
  );
}
