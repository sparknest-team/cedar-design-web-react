import { useState } from "react";

export default function Borders() {
  const [divider, setDivider] = useState(true);
  return (
    <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="border-less"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>border less</h4>
        <CCollapse defaultValue={["1"]} bordered={false}>
          <CCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="1">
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
      </section>
      <section
        style={{ minWidth: 0, maxWidth: "100%" }}
        data-comparison-scene="divider"
      >
        <h4 style={{ margin: "0 0 12px", fontSize: 14 }}>divider</h4>
        <CSpace
          direction="column"
          style={{
            width: "100%",
          }}
        >
          <CButton onClick={() => setDivider(!divider)}>
            {divider ? "Hide divider" : "Show divider"}
          </CButton>
          <CCollapse defaultValue={[]} divider={divider}>
            <CCollapse.Item
              title="Beijing Toutiao Technology Co., Ltd."
              name="1"
            >
              <div>Beijing Toutiao Technology Co., Ltd.</div>
            </CCollapse.Item>
            <CCollapse.Item
              title="Beijing Toutiao Technology Co., Ltd."
              name="2"
            >
              <div>Beijing Toutiao Technology Co., Ltd.</div>
            </CCollapse.Item>
            <CCollapse.Item
              title="Beijing Toutiao Technology Co., Ltd."
              name="3"
            >
              <div>Beijing Toutiao Technology Co., Ltd.</div>
            </CCollapse.Item>
          </CCollapse>
        </CSpace>
      </section>
    </div>
  );
}
