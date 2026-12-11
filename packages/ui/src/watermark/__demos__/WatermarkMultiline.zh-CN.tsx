import { useState } from "react";

export default function WatermarkMultiline() {
  const [date] = useState(() => {
    const now = new Date();
    return [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");
  });
  return (
    <CWatermark content={["Cedar Design", date]}>
      <div style={{ width: "100%", height: "300px" }} />
    </CWatermark>
  );
}
