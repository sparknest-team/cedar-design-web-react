import { useState } from "react";

export default function ProgressCustomColors() {
  const [gradient, setGradient] = useState(false);
  const color = gradient ? { "0%": "#722ed1", "100%": "#0fc6c2" } : "#722ed1";
  return (
    <CSpace direction="column" size="16px">
      <CSwitch
        value={gradient}
        onValueChange={(next) => setGradient(next === true)}
        aria-label="Gradient"
      />
      <CProgress percent={65} color={color} bufferColor="#eee5ff" />
      <CSpace wrap size="24px">
        <CProgress mode="circle" percent={65} rotate={90} color={color} />
        <CProgress
          mode="circle"
          percent={65}
          track={false}
          text={({ percent }) => <>{percent} / 100</>}
        />
      </CSpace>
    </CSpace>
  );
}
