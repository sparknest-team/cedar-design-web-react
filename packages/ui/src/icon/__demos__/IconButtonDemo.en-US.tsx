import { useState } from "react";

export default function IconButtonDemo() {
  const [count, setCount] = useState(0);

  return (
    <CSpace align="center" size={12}>
      <CButton variant="text" round aria-label="Confirm action" icon={<CIconCheckCircle />}
        onClick={() => setCount(value => value + 1)} />
      <output aria-live="polite">Confirmations {count}</output>
    </CSpace>
  );
}
