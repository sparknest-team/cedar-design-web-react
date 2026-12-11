import { useState } from "react";

export default function StatisticAnimation() {
  const [started, setStarted] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [origin, setOrigin] = useState(0);
  const [duration, setDuration] = useState(800);
  return (
    <>
      <CSpace size="xl" align="flex-end" wrap>
        <CStatistic
          title="Growth Rate"
          value={50.52}
          precision={2}
          valueFrom={0}
          start={started}
          animation
          prefix={
            <>
              <CIconArrowRise />
            </>
          }
          suffix={<>%</>}
        />
        <CButton status="primary" onClick={() => setStarted(true)}>
          Start
        </CButton>
      </CSpace>
      <CSpace direction="column" style={{ marginTop: "16px" }}>
        <h4 style={{ fontSize: "1.15rem", lineHeight: 1.25 }}>Dynamic animation</h4>
        <CStatistic
          title="Dynamic target"
          value={100}
          animation={enabled}
          valueFrom={origin}
          animationDuration={duration}
        />
        <CSpace wrap>
          <CButton onClick={() => setEnabled(!enabled)}>
            {enabled ? "Disable animation" : "Enable animation"}
          </CButton>
          <CButton onClick={() => setOrigin(origin === 0 ? 20 : 0)}>
            Change origin
          </CButton>
          <CButton onClick={() => setDuration(duration === 800 ? 1600 : 800)}>
            Change duration
          </CButton>
        </CSpace>
        <p>
          {" "}
          From: {origin}Duration: {duration}ms{" "}
        </p>
      </CSpace>
    </>
  );
}
