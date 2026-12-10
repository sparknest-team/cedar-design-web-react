import { useState } from "react";

const positions = [
  "top-right",
  "top-left",
  "bottom-right",
  "bottom-left",
  "left",
  "right",
] as const;
const inlinePositions = ["start", "end"] as const;

export default function BadgePositions() {
  const [offset, setOffset] = useState(0);
  const [dot, setDot] = useState(false);
  return (
    <CSpace direction="column" size={24}>
      <CSpace wrap>
        <CButton onClick={() => setOffset((value) => value + 1)}>
          Offset +1
        </CButton>
        <CButton onClick={() => setOffset((value) => value - 1)}>
          Offset -1
        </CButton>
        <CButton onClick={() => setOffset(0)}>Reset</CButton>
        <CSwitch
          value={dot}
          onValueChange={(value) => setDot(value === true)}
          aria-label="Toggle dot"
        />
      </CSpace>
      <output aria-live="polite">Offset: {offset}px</output>
      <CSpace wrap size={32}>
        {positions.map((position) => (
          <CBadge
            key={position}
            position={position}
            content={100}
            dot={dot}
            offsetX={offset}
            offsetY={offset}
          >
            <span
              style={{
                display: "inline-block",
                padding: "12px",
                border: "1px solid currentColor",
              }}
            >
              {position}
            </span>
          </CBadge>
        ))}
      </CSpace>
      <CSpace wrap size={24}>
        {inlinePositions.map((position) => (
          <CBadge
            key={position}
            mode="inline"
            inlinePosition={position}
            content={9}
            dot={dot}
            offsetY={offset}
            description={position}
          />
        ))}
      </CSpace>
    </CSpace>
  );
}
