import { useState } from "react";

export default function PaperLive() {
  const [bordered, setBordered] = useState(false);
  const [round, setRound] = useState(false);
  const [explicitRadius, setExplicitRadius] = useState(false);
  const [elevated, setElevated] = useState(false);
  const [clicks, setClicks] = useState(0);
  return (
    <section>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <CCheckbox
          editMode="direct"
          checked={bordered}
          onValueChange={(next) => setBordered(next === true)}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          纸张边框
        </CCheckbox>
        <CCheckbox
          editMode="direct"
          checked={round}
          onValueChange={(next) => setRound(next === true)}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          圆形纸张
        </CCheckbox>
        <CCheckbox
          editMode="direct"
          checked={explicitRadius}
          onValueChange={(next) => setExplicitRadius(next === true)}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          指定圆角半径
        </CCheckbox>
        <CCheckbox
          editMode="direct"
          checked={elevated}
          onValueChange={(next) => setElevated(next === true)}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          纸张阴影
        </CCheckbox>
      </div>
      <p role="status">表面点击次数：{clicks}</p>
      <CPaper
        bordered={bordered}
        round={round}
        radius={explicitRadius ? "12" : undefined}
        elevation={elevated ? 2 : false}
        width="160"
        height={100}
        style={{ display: "flex", alignItems: "center", justifyContent: "center" }}
        onClick={() => setClicks((value) => value + 1)}
      >
        <CButton htmlType="button">表面操作</CButton>
      </CPaper>
    </section>
  );
}
