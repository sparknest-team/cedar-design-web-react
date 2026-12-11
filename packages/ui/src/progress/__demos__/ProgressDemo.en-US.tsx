import { useState } from "react";

export default function ProgressDemo() {
  const [percent, setPercent] = useState(20);
  return (
    <>
      <CSpace wrap size="lg">
        <CProgress mode="circle" percent={percent} />
        <CProgress mode="circle" status="warning" percent={percent} />
        <CProgress mode="circle" status="danger" percent={percent} />
        <CProgress mode="circle" status="success" percent={percent} />
      </CSpace>
      <div style={{ marginTop: 20 }}>
        <CSlider
          value={percent}
          onValueChange={(value) => {
            if (typeof value === "number") setPercent(value);
          }}
          max={100}
          step={10}
          style={{ width: 150 }}
          aria-label="Progress"
        />
      </div>
    </>
  );
}
