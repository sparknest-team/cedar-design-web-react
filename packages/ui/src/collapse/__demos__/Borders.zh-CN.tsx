import { useState } from "react";

export default function Borders() {
  const [divider, setDivider] = useState(true);
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="border-less"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>无边框模式</h4>
        <CCollapse defaultValue={["1"]} bordered={false}>
          <CCollapse.Item title="北京今日头条科技有限公司" name="1">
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
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="divider"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>分割线</h4>
        <CSpace
          direction="column"
          style={{
            width: "100%",
          }}
        >
          <CButton onClick={() => setDivider(!divider)}>
            {divider ? "隐藏分隔线" : "显示分隔线"}
          </CButton>
          <CCollapse defaultValue={[]} divider={divider}>
            <CCollapse.Item
              title="北京今日头条科技有限公司"
              name="1"
            >
              <div>北京今日头条科技有限公司</div>
            </CCollapse.Item>
            <CCollapse.Item
              title="北京今日头条科技有限公司"
              name="2"
            >
              <div>北京今日头条科技有限公司</div>
            </CCollapse.Item>
            <CCollapse.Item
              title="北京今日头条科技有限公司"
              name="3"
            >
              <div>北京今日头条科技有限公司</div>
            </CCollapse.Item>
          </CCollapse>
        </CSpace>
      </section>
    </div>
  );
}
