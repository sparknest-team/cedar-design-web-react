import { useEffect, useRef, useState } from "react";
import type { InfiniteScrollStatus } from "@cedar-design/ui-react/infinite-scroll";

export default function InfiniteScrollCustom() {
  const [scroller, setScroller] = useState<HTMLDivElement | null>(null);
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState<InfiniteScrollStatus>("idle");
  const timer = useRef<number | undefined>(undefined);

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
      const next = count + 8;
      setCount(next);
      setStatus(next >= 32 ? "finished" : "idle");
    }, 600);
  }

  const items = Array.from({ length: count }, (_, index) => `Cedar list item ${index + 1}`);
  return (
    <div ref={setScroller} role="region" aria-label="Scrollable list" tabIndex={0} style={{ maxHeight: 320, overflowY: "auto" }}>
      <CInfiniteScroll status={status} target={scroller ?? undefined} onStatusChange={setStatus} onLoad={load} bottomOffset="2rem"
        loading={<CSpace align="center"><CLoading /> Loading next page</CSpace>} finished="All data loaded">
        <CList data={items} scrollbar={false}
          renderItem={({ item }) => <CList.Item>{item}</CList.Item>} />
      </CInfiniteScroll>
    </div>
  );
}
