import { useState } from "react";

export default function IconMotion() {
  const [angle, setAngle] = useState(90);
  const [spin, setSpin] = useState(false);

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap align="center" size={16}>
        <span>Rotation angle {angle}°</span>
        <CSlider
          min={0}
          max={360}
          step={45}
          value={angle}
          ariaLabel="Rotation angle"
          style={{ width: 180 }}
          onValueChange={next => { if (typeof next === "number") setAngle(next); }}
        />
        <CCheckbox checked={spin} onValueChange={next => setSpin(next === true)}>
          Spin continuously
        </CCheckbox>
      </CSpace>
      <p style={{ margin: 0 }}><CIconArrowRight size={28} rotate={angle} spin={spin} title="Direction marker" /></p>
    </CSpace>
  );
}
