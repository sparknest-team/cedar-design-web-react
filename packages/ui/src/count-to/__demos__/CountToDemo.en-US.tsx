import { useRef } from "react";
import type { CountToInstance } from "@cedar-design/ui-react/count-to";

export default function CountToDemo() {
  const counter = useRef<CountToInstance>(null);
  return (
    <CSpace direction="column">
      <CCountTo ref={counter} to={123456} autoStart={false} />
      <CSpace>
        <CButton status="primary" onClick={() => counter.current?.start()}>Start</CButton>
        <CButton onClick={() => counter.current?.pause()}>Pause</CButton>
        <CButton onClick={() => counter.current?.reset()}>Reset</CButton>
      </CSpace>
    </CSpace>
  );
}
