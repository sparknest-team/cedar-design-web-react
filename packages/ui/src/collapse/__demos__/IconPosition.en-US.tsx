import { useState } from "react";

export default function IconPosition() {
  const [hideIcon, setHideIcon] = useState(false);
  const [position, setPosition] = useState<"left" | "right">("left");
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CSpace>
        <CButton
          onClick={() => setPosition(position === "right" ? "left" : "right")}
        >
          {position === "right" ? "Icon left" : "Icon right"}
        </CButton>
        <CButton onClick={() => setHideIcon(!hideIcon)}>
          {hideIcon ? "Show icon" : "Hide icon"}
        </CButton>
      </CSpace>
      <CCollapse
        defaultValue={["1"]}
        expandIconPosition={position}
        showExpandIcon={!hideIcon}
      >
        <CCollapse.Item
          title="Beijing Toutiao Technology Co., Ltd."
          name="1"
          extra={<CTag size="sm">city</CTag>}
        >
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </CCollapse.Item>
        <CCollapse.Item
          title="Beijing Toutiao Technology Co., Ltd."
          name="2"
          disabled
        >
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </CCollapse.Item>
        <CCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="3">
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </CCollapse.Item>
      </CCollapse>
    </CSpace>
  );
}
