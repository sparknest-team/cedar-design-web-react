import { useRef } from "react";
import type { CountdownInstance } from "@cedar-design/ui-react/countdown";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function CountdownDemo() {
  const timer = useRef<CountdownInstance>(null);
  return (
    <CSpace direction="column" align="flex-start">
      <CCountdown ref={timer} time={5000} autoStart={false} format="ss.SSS"
        onEnd={() => Message.info("倒计时结束！")} />
      <CSpace>
        <CButton status="primary" onClick={() => timer.current?.start()}>开始</CButton>
        <CButton onClick={() => timer.current?.pause()}>暂停</CButton>
        <CButton onClick={() => timer.current?.reset()}>重置</CButton>
      </CSpace>
    </CSpace>
  );
}
