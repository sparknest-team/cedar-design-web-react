import { useState } from "react";

export default function ButtonFeedback() {
  const [ripple, setRipple] = useState(true);
  const [elevation, setElevation] = useState(0);

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox
          checked={ripple}
          onValueChange={(next) => setRipple(next === true)}
        >
          水波反馈
        </CCheckbox>
        <label>
          阴影层级
          <CInputNumber
            value={elevation}
            onValueChange={(n) => setElevation(typeof n === "number" ? n : 0)}
            min={0}
            max={24}
            aria-label="按钮阴影层级"
          />
        </label>
      </CSpace>
      <CButton variant="default" ripple={ripple} elevation={elevation}>
        点击比较反馈
      </CButton>
    </CSpace>
  );
}
