import { useState } from "react";

const companies = [
  { date: "2012-08", name: "Toutiao", description: "Founded in 2012",
    logo: "https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/b5d834b83708a269b4562924436eac48.png~tplv-uwbnlip3yd-png.png" },
  { date: "2017-05", name: "Xigua Video", description: "Founded in 2017",
    logo: "https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/385ed540c359ec8a9b9ce2b5fe89b098.png~tplv-uwbnlip3yd-png.png" },
  { date: "2018-07", name: "Pipidance", description: "Founded in 2018",
    logo: "https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/385ed540c359ec8a9b9ce2b5fe89b098.png~tplv-uwbnlip3yd-png.png" },
];

const sectionStyle = { minWidth: 0, maxWidth: "100%" };
const headingStyle = { margin: "0 0 12px", fontSize: 14 };
const companyItems = companies.map(company => (
  <CTimeline.Item key={company.date} label={company.date}>
    <CRow style={{ display: "inline-flex", alignItems: "center" }}>
      <CImage width={40} height={40} alt="" objectFit="cover" previewDisabled style={{ marginRight: 16, marginBottom: 12 }} src={company.logo} />
      <div style={{ marginBottom: 12 }}>
        {company.name}
        <div style={{ fontSize: 12, color: "#4E5969" }}>{company.description}</div>
      </div>
    </CRow>
  </CTimeline.Item>
));

export default function Layout() {
  const [vertical, setVertical] = useState<"left" | "right" | "alternate">("left");
  const [horizontal, setHorizontal] = useState<"top" | "bottom" | "alternate">("top");
  const [position, setPosition] = useState<"same" | "relative">("same");
  const [placement, setPlacement] = useState<"left" | "right" | "alternate">("left");
  return (
    <div style={{ ...sectionStyle, display: "grid", gap: 24 }}>
      <section data-comparison-scene="vertical" style={sectionStyle}>
        <h4 style={headingStyle}>vertical</h4>
        <div>
          <CRow align="center" style={{ marginBottom: 24 }}>
            <CTypography.Text>mode: &nbsp; &nbsp;</CTypography.Text>
            <CRadio.Group aria-label="mode" value={vertical} onChange={value => {
              if (value === "left" || value === "right" || value === "alternate") setVertical(value);
            }}>
              <CRadio value="left">left</CRadio>
              <CRadio value="right">right</CRadio>
              <CRadio value="alternate">alternate</CRadio>
            </CRadio.Group>
          </CRow>
          <CTimeline aria-label="Milestone history" mode={vertical} labelPosition="relative">
            {companyItems}
          </CTimeline>
        </div>
      </section>
      <section data-comparison-scene="direction" style={sectionStyle}>
        <h4 style={headingStyle}>direction</h4>
        <div>
          <CRow align="center" style={{ marginBottom: 24 }}>
            <CTypography.Text>mode: &nbsp; &nbsp;</CTypography.Text>
            <CRadio.Group aria-label="mode" value={horizontal} onChange={value => {
              if (value === "top" || value === "bottom" || value === "alternate") setHorizontal(value);
            }}>
              <CRadio value="top">top</CRadio>
              <CRadio value="bottom">bottom</CRadio>
              <CRadio value="alternate">alternate</CRadio>
            </CRadio.Group>
          </CRow>
          <CTimeline aria-label="Milestone history" mode={horizontal} orientation="horizontal" pending>
            {companyItems}
          </CTimeline>
        </div>
      </section>
      <section data-comparison-scene="label" style={sectionStyle}>
        <h4 style={headingStyle}>label</h4>
        <div>
          <CRow align="center">
            <CTypography.Text>labelPosition: &nbsp; &nbsp;</CTypography.Text>
            <CRadio.Group aria-label="labelPosition" value={position} onChange={value => {
              if (value === "same" || value === "relative") setPosition(value);
            }}>
              <CRadio value="same">same</CRadio>
              <CRadio value="relative">relative</CRadio>
            </CRadio.Group>
          </CRow>
          <CRow align="center" style={{ margin: "20px 0 24px" }}>
            <CTypography.Text>mode: &nbsp; &nbsp;</CTypography.Text>
            <CRadio.Group aria-label="mode" value={placement} onChange={value => {
              if (value === "left" || value === "right" || value === "alternate") setPlacement(value);
            }}>
              <CRadio value="left">left</CRadio>
              <CRadio value="right">right</CRadio>
              <CRadio value="alternate">alternate</CRadio>
            </CRadio.Group>
          </CRow>
          <CTimeline aria-label="Milestone history" mode={placement} labelPosition={position}>
            <CTimeline.Item label="2017-03-10" dotColor="#52C419">The first milestone</CTimeline.Item>
            <CTimeline.Item label="2018-05-12" dotColor="#F5222D">The second milestone</CTimeline.Item>
            <CTimeline.Item label="2020-09-30" contentPlacement="left">The third milestone</CTimeline.Item>
          </CTimeline>
        </div>
      </section>
    </div>
  );
}
