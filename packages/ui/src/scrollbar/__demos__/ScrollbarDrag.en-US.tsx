import { useState } from "react";

export default function ResizableArchive() {
  const [height, setHeight] = useState(130);
  const [position, setPosition] = useState(0);
  return <div>
    <CRadioGroup
      variant="enclosed"
      size="sm"
      aria-label="Viewport height"
      value={height}
      options={[
        { label: "130 px", value: 130 },
        { label: "190 px", value: 190 },
      ]}
      onValueChange={next => {
        if (typeof next === "number") setHeight(next);
      }}
    />
    <CScrollbar role="region" type="track" aria-label="Resizable log" tabIndex={0}
      style={{ height, width: 260, maxWidth: "100%" }}
      onScroll={event => setPosition(Math.round((event.currentTarget as HTMLDivElement).scrollTop))}>
      <ol style={{ margin: 0 }}>
        {Array.from({ length: 35 }, (_, index) => <li key={index}>Dispatch entry {index + 1}</li>)}
      </ol>
    </CScrollbar>
    <output>Vertical position {position} px</output>
  </div>;
}
