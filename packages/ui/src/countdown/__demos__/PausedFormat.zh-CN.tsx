import { useRef, useState } from "react";
import type { CountdownInstance } from "@cedar-design/ui-react/countdown";

export default function PausedFormat() {
  const timer = useRef<CountdownInstance>(null);
  const [finished, setFinished] = useState(false);
  const [format, setFormat] = useState("ss.SSS");
  return <section>
    <CRadio.Group aria-label="时间格式" value={format} onChange={value => { if (typeof value === "string") setFormat(value); }}>
        <CRadio value="ss.SSS">ss.SSS</CRadio>
        <CRadio value="mm:ss">mm:ss</CRadio>
      </CRadio.Group>
    <CCountdown time={3000} format={format} autoStart={false} ref={timer} onEnd={() => setFinished(true)}/>
    <CButton onClick={() => timer.current?.start()}>开始或继续</CButton>
    <CButton onClick={() => timer.current?.pause()}>暂停</CButton>
    <CButton onClick={() => { setFinished(false); timer.current?.reset(); }}>重置</CButton>
    <span role="status">{finished ? "时间到" : ""}</span>
  </section>;
}
