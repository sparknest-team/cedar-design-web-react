import { useState } from "react";
import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function IconButtonDemo() {
  const [count, setCount] = useState(0);

  return (
    <CSpace align="center" size={12}>
      <CButton
        variant="text"
        shape="circle"
        aria-label="Confirm action"
        icon={<CIconCheckCircle />}
        onClick={() => {
          setCount(value => value + 1);
          Message.success("Click received");
        }}
      />
      <output aria-live="polite">Confirmations {count}</output>
    </CSpace>
  );
}
