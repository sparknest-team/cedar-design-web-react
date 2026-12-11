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
          {position === "right" ? "图标居左" : "图标居右"}
        </CButton>
        <CButton onClick={() => setHideIcon(!hideIcon)}>
          {hideIcon ? "显示图标" : "隐藏图标"}
        </CButton>
      </CSpace>
      <CCollapse
        defaultValue={["1"]}
        expandIconPosition={position}
        showExpandIcon={!hideIcon}
      >
        <CCollapse.Item
          title="北京今日头条科技有限公司"
          name="1"
          extra={<CTag size="sm">城市</CTag>}
        >
          <div>北京今日头条科技有限公司</div>
        </CCollapse.Item>
        <CCollapse.Item
          title="北京今日头条科技有限公司"
          name="2"
          disabled
        >
          <div>北京今日头条科技有限公司</div>
        </CCollapse.Item>
        <CCollapse.Item title="北京今日头条科技有限公司" name="3">
          <div>北京今日头条科技有限公司</div>
        </CCollapse.Item>
      </CCollapse>
    </CSpace>
  );
}
