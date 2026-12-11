import { useState } from "react";

export default function PanelSize() {
  const [width, setWidth] = useState(180);
  const [height, setHeight] = useState(100);
  const [accept, setAccept] = useState(true);
  const [borderBox, setBorderBox] = useState(true);
  const [request, setRequest] = useState("");
  return <section>
    <label><input type="checkbox" checked={accept} onChange={event => setAccept(event.target.checked)} /> Accept size changes</label>
    <label><input type="checkbox" checked={borderBox} onChange={event => setBorderBox(event.target.checked)} /> border-box</label>
    <CResizeBox component="section" aria-label="Reading panel"
      width={width} height={height} directions={["right", "bottom"]}
      style={{ boxSizing: borderBox ? "border-box" : "content-box", padding: 8, border: "2px solid currentColor" }}
      onWidthChange={value => {
        setRequest("Requested width " + value + " px");
        if (accept) setWidth(value);
      }}
      onHeightChange={value => {
        setRequest("Requested height " + value + " px");
        if (accept) setHeight(value);
      }}>
      <p>Panel preview</p>
    </CResizeBox>
    <output aria-label="Current dimensions">{width} × {height} px</output>
    <output aria-label="Latest request">{request}</output>
  </section>;
}
