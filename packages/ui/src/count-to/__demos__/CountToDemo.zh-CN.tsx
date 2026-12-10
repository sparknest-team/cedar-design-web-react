import { useRef } from "react";
import type { CountToInstance } from "@cedar-design/ui-react/count-to";

export default function CountToDemo() {
  const counter = useRef<CountToInstance>(null);
  return (
    <CSpace direction="column">
      <CCountTo ref={counter} to={123456} autoStart={false} />
      <CSpace>
        <CButton status="primary" onClick={() => counter.current?.start()}>开始</CButton>
        <CButton onClick={() => counter.current?.pause()}>暂停</CButton>
        <CButton onClick={() => counter.current?.reset()}>重置</CButton>
      </CSpace>
    </CSpace>
  );
}
