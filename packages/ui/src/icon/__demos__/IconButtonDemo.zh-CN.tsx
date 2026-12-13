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
        aria-label="确认操作"
        icon={<CIconCheckCircle />}
        onClick={() => {
          setCount(value => value + 1);
          Message.success("点击成功");
        }}
      />
      <output aria-live="polite">确认次数 {count}</output>
    </CSpace>
  );
}
