import { useState } from "react";

export default function PanelSize() {
  const [width, setWidth] = useState(180);
  const [height, setHeight] = useState(100);
  const [accept, setAccept] = useState(true);
  const [borderBox, setBorderBox] = useState(true);
  const [request, setRequest] = useState("");
  return <section>
    <label><input type="checkbox" checked={accept} onChange={event => setAccept(event.target.checked)} /> 接受尺寸调整</label>
    <label><input type="checkbox" checked={borderBox} onChange={event => setBorderBox(event.target.checked)} /> border-box</label>
    <CResizeBox component="section" aria-label="阅读面板"
      width={width} height={height} directions={["right", "bottom"]}
      style={{ boxSizing: borderBox ? "border-box" : "content-box", padding: 8, border: "2px solid currentColor" }}
      onWidthChange={value => {
        setRequest("请求宽度 " + value + " px");
        if (accept) setWidth(value);
      }}
      onHeightChange={value => {
        setRequest("请求高度 " + value + " px");
        if (accept) setHeight(value);
      }}>
      <p>面板预览</p>
    </CResizeBox>
    <output aria-label="当前尺寸">{width} × {height} px</output>
    <output aria-label="最新请求">{request}</output>
  </section>;
}
