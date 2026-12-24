import { useState } from "react";

export default function CountToFloor() {
  const [precision, setPrecision] = useState(9);
  return (
    <CSpace direction="column">
      <p>Small value: -1.234e-7</p>
      <CCountTo className="scientific-small" from={-1.234e-7} to={-1.234e-7} precision={precision} autoStart={false} />
      <CButton onClick={() => setPrecision(value => value === 9 ? 8 : 9)}>Toggle precision</CButton>
      <p role="status">Precision: {precision} Changes formatting without replay.</p>
      <p>Large value, precision -23:</p>
      <CCountTo className="scientific-large" from={-1.234e24} to={-1.234e24} precision={-23} autoStart={false} />
      <p>Floor toward negative infinity:</p>
      <CCountTo className="negative-floor" from={-12.351} to={-12.351} precision={2} autoStart={false} />
    </CSpace>
  );
}
