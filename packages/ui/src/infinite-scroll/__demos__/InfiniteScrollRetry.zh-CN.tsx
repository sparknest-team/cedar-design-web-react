import { useEffect, useRef, useState } from "react";
import type { InfiniteScrollStatus } from "@cedar-design/ui-react/infinite-scroll";

export default function InfiniteScrollRetry() {
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState<InfiniteScrollStatus>("idle");
  const timer = useRef<number | undefined>(undefined);
  const failedOnce = useRef(false);

  const interrupted = useRef(false);
  useEffect(() => {
    if (interrupted.current) {
      interrupted.current = false;
      setStatus("idle");
    }
    return () => {
      interrupted.current = timer.current !== undefined;
      window.clearTimeout(timer.current);
      timer.current = undefined;
    };
  }, []);

  function load() {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      if (!failedOnce.current && count === 8) {
        failedOnce.current = true;
        setStatus("error");
        return;
      }
      const next = count + 8;
      setCount(next);
      setStatus(next >= 32 ? "finished" : "idle");
    }, 600);
  }

  const items = Array.from({ length: count }, (_, index) => `Cedar 列表项 ${index + 1}`);
  return (
    <div ref={setScroller} role="region" aria-label="滚动列表" tabIndex={0} style={{ maxHeight: 320, overflowY: "auto" }}>
      <CInfiniteScroll status={status} target={scroller ?? undefined} onStatusChange={setStatus} onLoad={load} onRetry={load}
        error={retry => <>加载失败，<CButton variant="text" size="sm" status="primary" onClick={retry}>点击重试</CButton></>}>
        <CList data={items} scrollbar={false}
          renderItem={({ item }) => <CList.Item>{item}</CList.Item>} />
      </CInfiniteScroll>
    </div>
  );
}
