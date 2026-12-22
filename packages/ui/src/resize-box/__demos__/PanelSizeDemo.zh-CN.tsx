import { useState } from "react";

export default function PanelSize() {
  const [width, setWidth] = useState(180);
  const [height, setHeight] = useState(100);
  const [accept, setAccept] = useState(true);
  const [borderBox, setBorderBox] = useState(true);
  const [request, setRequest] = useState("");
  return <section>
    <CSpace wrap size={12}>
      <CCheckbox checked={accept} onValueChange={checked => setAccept(checked === true)}>接受尺寸调整</CCheckbox>
      <CCheckbox checked={borderBox} onValueChange={checked => setBorderBox(checked === true)}>border-box</CCheckbox>
    </CSpace>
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
