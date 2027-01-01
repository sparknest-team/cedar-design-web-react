import { Activity, useState } from "react";

export default function SchedulerLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [moves, setMoves] = useState(0);

  return (
    <div>
      <CButton onClick={() => setPlaying(value => !value)}>Autoplay</CButton>
      <CButton onClick={() => setActive(value => !value)}>Activate</CButton>
      <CButton onClick={() => setMounted(value => !value)}>Mount</CButton>
      <p>
        Current {current}; changes {moves}. Suspend during autoplay or loop settlement, then activate. Old work must not replay.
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
              <CCarousel.Item key={item}>Slide {item}</CCarousel.Item>
            ))}
          </CCarousel>
        </Activity>
      )}
    </div>
  );
}
