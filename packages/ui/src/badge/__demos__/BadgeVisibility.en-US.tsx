import { useState } from "react";

export default function BadgeVisibility() {
  const [show, setShow] = useState(true);
  const [content, setContent] = useState(1);
  return (
    <CSpace direction="column">
      <CSpace wrap>
        <CSwitch
          value={show}
          onValueChange={(value) => setShow(value === true)}
          aria-label="Show badge"
        />
        <CButton onClick={() => setContent((value) => value + 1)}>Add</CButton>
        <CButton onClick={() => setContent((value) => Math.max(0, value - 1))}>
          Subtract
        </CButton>
      </CSpace>
      <CBadge content={0} show={show} showZero description="show-zero true" />
      <CBadge
        content={0}
        show={show}
        showZero={false}
        description="show-zero false"
      />
      <CBadge content={content} show={show} description="Messages" />
      <CBadge content={content} show={show} dot description="Activity" />
    </CSpace>
  );
}
