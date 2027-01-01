import { Activity, useState } from "react";

export default function SchedulerLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [moves, setMoves] = useState(0);

  return (
    <div>
      <CButton onClick={() => setPlaying(value => !value)}>自动播放</CButton>
      <CButton onClick={() => setActive(value => !value)}>停用与激活</CButton>
      <CButton onClick={() => setMounted(value => !value)}>卸载与挂载</CButton>
      <p>
        当前索引：{current}，切换通知：{moves}。在自动播放或循环过渡期间停用再重新激活，旧任务不会补播。
      </p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <CCarousel
            value={current}
            autoPlay={playing ? { interval: 1000 } : false}
            moveSpeed={600}
            height={180}
            keyboard
            mousewheel
            onChange={(next) => {
          setCurrent(next);
          setMoves(count => count + 1);
        }}
          >
            {[1, 2, 3].map(item => (
              <CCarousel.Item key={item}>幻灯片 {item}</CCarousel.Item>
            ))}
          </CCarousel>
        </Activity>
      )}
    </div>
  );
}
