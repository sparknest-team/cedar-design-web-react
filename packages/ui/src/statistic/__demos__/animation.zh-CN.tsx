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
        <h4 style={{ fontSize: "1.15rem", lineHeight: 1.25 }}>动态开关与配置</h4>
        <CStatistic
          title="动态目标"
          value={100}
          animation={enabled}
          valueFrom={origin}
          animationDuration={duration}
        />
        <CSpace wrap>
          <CButton onClick={() => setEnabled(!enabled)}>
            {enabled ? "关闭动画" : "启用动画"}
          </CButton>
          <CButton onClick={() => setOrigin(origin === 0 ? 20 : 0)}>
            切换起点
          </CButton>
          <CButton onClick={() => setDuration(duration === 800 ? 1600 : 800)}>
            切换时长
          </CButton>
        </CSpace>
        <p>
          {" "}
          起点 {origin}；时长 {duration}ms{" "}
        </p>
      </CSpace>
    </>
  );
}
