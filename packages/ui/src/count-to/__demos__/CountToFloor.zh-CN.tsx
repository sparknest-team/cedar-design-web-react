import { useState } from "react";

export default function CountToFloor() {
  const [precision, setPrecision] = useState(9);
  return (
    <CSpace direction="column">
      <p>微小数值</p>
      <CCountTo className="scientific-small" from={-1.234e-7} to={-1.234e-7} precision={precision} autoStart={false} />
      <CButton onClick={() => setPrecision(value => value === 9 ? 8 : 9)}>切换精度</CButton>
      <p role="status">精度：{precision}。仅改变展示精度，不重播。</p>
      <p>大数按十进制位取整</p>
      <CCountTo className="scientific-large" from={-1.234e24} to={-1.234e24} precision={-23} autoStart={false} />
      <p>向负无穷取整</p>
      <CCountTo className="negative-floor" from={-12.351} to={-12.351} precision={2} autoStart={false} />
    </CSpace>
  );
}
