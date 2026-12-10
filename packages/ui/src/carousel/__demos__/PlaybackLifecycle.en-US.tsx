import { Activity, useState } from "react";

export default function PlaybackLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [current, setCurrent] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [changes, setChanges] = useState(0);
  return (
    <div>
      <CButton onClick={() => setPlaying(value => !value)}>Autoplay</CButton>
      <CButton onClick={() => setActive(value => !value)}>Activate</CButton>
      <CButton onClick={() => setMounted(value => !value)}>Mount</CButton>
      <p>Current {current}; changes {changes}. Suspend during autoplay or loop settlement, then activate. Old work must not replay.</p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <CCarousel value={current} onValueChange={setCurrent} height={180} autoPlay={playing ? { interval: 1000 } : false}
            moveSpeed={600} keyboard mousewheel onChange={() => setChanges(count => count + 1)}>
            {[1, 2, 3].map(page => <CCarousel.Item key={page}>Slide {page}</CCarousel.Item>)}
          </CCarousel>
        </Activity>
      )}
    </div>
  );
}
