import { useEffect, useRef, useState } from "react";
export default function SkeletonFullscreen() {
  const [loading, setLoading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function show() {
    clearTimeout(timer.current);
    setLoading(true);
    timer.current = setTimeout(() => setLoading(false), 2000);
  }
  return (
    <>
      <CButton status="danger" onClick={show}>
        Toggle full screen
      </CButton>
      <CSkeleton fullscreen loading={loading} />
    </>
  );
}
