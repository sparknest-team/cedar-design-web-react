import { useRef } from "react";
import type { CountdownInstance } from "@cedar-design/ui-react/countdown";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function CountdownDemo() {
  const timer = useRef<CountdownInstance>(null);
  return (
    <CSpace direction="column" align="flex-start">
      <CCountdown ref={timer} time={5000} autoStart={false} format="ss.SSS"
        onEnd={() => Message.info("end!")} />
      <CSpace>
        <CButton status="primary" onClick={() => timer.current?.start()}>Start</CButton>
        <CButton onClick={() => timer.current?.pause()}>Pause</CButton>
        <CButton onClick={() => timer.current?.reset()}>Reset</CButton>
      </CSpace>
    </CSpace>
  );
}
