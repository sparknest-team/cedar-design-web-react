import { useState } from "react";

export default function FormatValues() {
  const [format, setFormat] = useState("HH:mm:ss.SSS");
  return (
    <section>
      <CRadio.Group aria-label="Time format" value={format} onChange={value => { if (typeof value === "string") setFormat(value); }}>
        <CRadio value="HH:mm:ss.SSS">HH:mm:ss.SSS</CRadio>
        <CRadio value="DD:HH:mm:ss">DD:HH:mm:ss</CRadio>
        <CRadio value="mm:ss">mm:ss</CRadio>
        <CRadio value="SSS / SS / S">SSS / SS / S</CRadio>
      </CRadio.Group>
      <CCountdown time={90061007} autoStart={false} format={format} />
      <CCountdown time={90061007} autoStart={false}>
        {({days, hours, minutes, seconds, milliseconds}) => (
          <span>{days} days · {hours} hours · {minutes} minutes ·
          {seconds} seconds · {String(milliseconds).padStart(3, "0")} ms</span>
        )}
      </CCountdown>
    </section>
  );
}
