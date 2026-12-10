import { useRef, useState } from "react";
import type { CountToInstance } from "@cedar-design/ui-react/count-to";

const linear = (value: number) => value;
const easeOutCubic = (value: number) => 1 - (1 - value) ** 3;

export default function CountToEasing() {
  const counter = useRef<CountToInstance>(null);
  const [cubic, setCubic] = useState(false);
  const [applied, setApplied] = useState("linear");
  const next = cubic ? "ease-out cubic" : "linear";

  function replay() {
    setApplied(next);
    counter.current?.reset();
  }
  return (
    <CSpace direction="column">
      <CCountTo ref={counter} to={100} duration={1200} timingFunction={cubic ? easeOutCubic : linear} />
      <CSpace>
        <CButton onClick={() => setCubic(value => !value)}>Change curve</CButton>
        <CButton onClick={replay}>Replay</CButton>
      </CSpace>
      <p role="status">Next: {next}; current: {applied}.</p>
      <p>Changing the curve applies on replay.</p>
    </CSpace>
  );
}
