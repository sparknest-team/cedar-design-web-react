import { useRef, useState } from "react";
import type { CountToInstance } from "@cedar-design/ui-react/count-to";

export default function CountToZero() {
  const counter = useRef<CountToInstance>(null);
  const [duration, setDuration] = useState(0);
  const [ends, setEnds] = useState(0);
  return (
    <CSpace direction="column">
      <CCountTo ref={counter} from={0} to={100} duration={duration} onEnd={() => setEnds(value => value + 1)} />
      <CSpace>
        <CButton onClick={() => setDuration(value => value === 0 ? 600 : 0)}>Toggle duration</CButton>
        <CButton onClick={() => counter.current?.reset()}>Replay</CButton>
      </CSpace>
      <p role="status">Duration: {duration}ms; end: {ends}. 0 finishes on the next frame without scheduling continuous animation.</p>
    </CSpace>
  );
}
