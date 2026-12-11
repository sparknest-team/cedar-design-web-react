import { useState } from "react";

export default function WatermarkFullscreen() {
  const [fullscreen, setFullscreen] = useState(false);
  return (
    <CWatermark content="Cedar Design" fullscreen={fullscreen} zIndex={99}>
      <div style={{ minHeight: 160, display: "grid", placeItems: "center" }}>
        <CButton
          status="primary"
          onClick={() => setFullscreen((open) => !open)}
        >
          {fullscreen ? "退出全屏水印" : "开启全屏水印"}
        </CButton>
      </div>
    </CWatermark>
  );
}
