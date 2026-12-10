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
          Paper border
        </CCheckbox>
        <CCheckbox
          editMode="direct"
          checked={round}
          onValueChange={(next) => setRound(next === true)}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          Round paper
        </CCheckbox>
        <CCheckbox
          editMode="direct"
          checked={explicitRadius}
          onValueChange={(next) => setExplicitRadius(next === true)}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          Explicit radius
        </CCheckbox>
        <CCheckbox
          editMode="direct"
          checked={elevated}
          onValueChange={(next) => setElevated(next === true)}
          style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
        >
          Paper shadow
        </CCheckbox>
      </div>
      <p role="status">Surface clicks: {clicks}</p>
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
        <CButton htmlType="button">Surface action</CButton>
      </CPaper>
    </section>
  );
}
