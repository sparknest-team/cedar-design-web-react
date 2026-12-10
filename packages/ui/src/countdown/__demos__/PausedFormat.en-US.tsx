import { useRef, useState } from "react";
import type { CountdownInstance } from "@cedar-design/ui-react/countdown";

export default function PausedFormat() {
  const timer = useRef<CountdownInstance>(null);
  const [finished, setFinished] = useState(false);
  const [format, setFormat] = useState("ss.SSS");
  return <section>
    <CRadio.Group aria-label="Time format" value={format} onChange={value => { if (typeof value === "string") setFormat(value); }}>
        <CRadio value="ss.SSS">ss.SSS</CRadio>
        <CRadio value="mm:ss">mm:ss</CRadio>
      </CRadio.Group>
    <CCountdown time={3000} format={format} autoStart={false} ref={timer} onEnd={() => setFinished(true)}/>
    <CButton onClick={() => timer.current?.start()}>Start or resume</CButton>
    <CButton onClick={() => timer.current?.pause()}>Pause</CButton>
    <CButton onClick={() => { setFinished(false); timer.current?.reset(); }}>Reset</CButton>
    <span role="status">{finished ? "Time is up" : ""}</span>
  </section>;
}
