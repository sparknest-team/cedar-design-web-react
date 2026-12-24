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
          aria-label="显示徽标"
        />
        <CButton onClick={() => setContent((value) => value + 1)}>增加</CButton>
        <CButton onClick={() => setContent((value) => Math.max(0, value - 1))}>
          减少
        </CButton>
      </CSpace>
      <CBadge content={0} show={show} showZero description="显示零值（showZero）" />
      <CBadge
        content={0}
        show={show}
        showZero={false}
        description="隐藏零值"
      />
      <CBadge content={content} show={show} description="消息" />
      <CBadge content={content} show={show} dot description="动态" />
    </CSpace>
  );
}
