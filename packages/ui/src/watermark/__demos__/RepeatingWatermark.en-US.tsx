import { useState } from "react";

export default function RepeatingWatermark() {
  const [shown, setShown] = useState(true);
  const [dark, setDark] = useState(false);
  const [content, setContent] = useState("LOCAL DEMO 200");
  const [clicks, setClicks] = useState(0);
  return (
    <section>
      <CCheckbox
        checked={dark}
        onValueChange={(next) => setDark(next === true)}
      >
        {" "}
        Dark surface
      </CCheckbox>
      <CCheckbox
        checked={shown}
        onValueChange={(next) => setShown(next === true)}
      >
        {" "}
        Show watermark
      </CCheckbox>
      <label>
        Watermark text
        <CInput
          value={content}
          onValueChange={(next) => setContent(next ?? "")}
        />
      </label>
      {shown && (
        <CWatermark
          content={content}
          font={{ color: dark ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.25)" }}
          style={{
            background: dark ? "#1f2937" : "#ffffff",
            color: dark ? "#ffffff" : "#111827",
          }}
        >
          <div
            style={{
              minHeight: 240,
              display: "grid",
              placeContent: "center",
              gap: 12,
            }}
          >
            <p>Local synthetic content</p>
            <CButton htmlType="button" onClick={() => setClicks((n) => n + 1)}>
              Click through
            </CButton>
          </div>
        </CWatermark>
      )}
      <p role="status">
        {" "}
        Visible: {String(shown)} · Dark: {String(dark)} · Clicks: {clicks}
      </p>
    </section>
  );
}
