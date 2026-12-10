import { Activity, useState } from "react";

export default function PlaybackLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [current, setCurrent] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [changes, setChanges] = useState(0);
  return (
    <div>
      <CButton onClick={() => setPlaying(value => !value)}>自动播放</CButton>
      <CButton onClick={() => setActive(value => !value)}>停用与激活</CButton>
      <CButton onClick={() => setMounted(value => !value)}>卸载与挂载</CButton>
      <p>当前页 {current}，切换次数 {changes}。在自动播放或循环切页时停用，再重新激活，观察是否重复切页。</p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <CCarousel value={current} onValueChange={setCurrent} height={180} autoPlay={playing ? { interval: 1000 } : false}
            moveSpeed={600} keyboard mousewheel onChange={() => setChanges(count => count + 1)}>
            {[1, 2, 3].map(page => <CCarousel.Item key={page}>幻灯片 {page}</CCarousel.Item>)}
          </CCarousel>
        </Activity>
      )}
    </div>
  );
}
