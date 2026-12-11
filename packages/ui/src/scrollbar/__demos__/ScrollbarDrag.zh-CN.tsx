import { useState } from "react";

export default function ResizableArchive() {
  const [height, setHeight] = useState(130);
  const [position, setPosition] = useState(0);
  return <div>
    <label>视口高度
      <select value={height} onChange={event => setHeight(Number(event.target.value))}>
        <option value={130}>130 px</option>
        <option value={190}>190 px</option>
      </select>
    </label>
    <CScrollbar role="region" type="track" aria-label="可调整的日志" tabIndex={0}
      style={{ height, width: 260, maxWidth: "100%" }}
      onScroll={event => setPosition(Math.round((event.currentTarget as HTMLDivElement).scrollTop))}>
      <ol style={{ margin: 0 }}>
        {Array.from({ length: 35 }, (_, index) => <li key={index}>派送日志 {index + 1}</li>)}
      </ol>
    </CScrollbar>
    <output>纵向位置 {position} px</output>
  </div>;
}
