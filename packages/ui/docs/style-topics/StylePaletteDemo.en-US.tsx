import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/style";
import "@cedar-design/ui-react/message/style";

const steps = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] as const;

const functionalHues = [
  { name: "primary", label: "Primary (Primary color)" },
  { name: "success", label: "Success" },
  { name: "warning", label: "Warning" },
  { name: "danger", label: "Danger" },
  { name: "link", label: "Link" },
  { name: "gray", label: "Gray" },
] as const;

const chromaticHues = [
  { name: "brand", label: "Brand" },
  { name: "red", label: "Red" },
  { name: "orangered", label: "Orangered" },
  { name: "orange", label: "Orange" },
  { name: "gold", label: "Gold" },
  { name: "yellow", label: "Yellow" },
  { name: "lime", label: "Lime" },
  { name: "green", label: "Green" },
  { name: "cyan", label: "Cyan" },
  { name: "blue", label: "Blue" },
  { name: "purple", label: "Purple" },
  { name: "pinkpurple", label: "Pinkpurple" },
  { name: "magenta", label: "Magenta" },
] as const;

function copyToken(token: string) {
  navigator.clipboard
    ?.writeText(token)
    .then(() => Message.success("Copied: " + token))
    .catch(() => Message.error("Copy failed"));
}

function HueGrid({ hues }: { hues: readonly { name: string; label: string }[] }) {
  return (
    <div
      className="style-palette-hue-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "16px 20px",
        marginBottom: 8,
      }}
    >
      {hues.map(hue => (
        <div key={hue.name} style={{ minWidth: 0 }}>
          <div style={{ marginBottom: 6, fontSize: 13, color: "var(--c-sys-color-content-tertiary)" }}>
            {hue.label}
          </div>
          <div style={{ display: "flex", gap: 2, overflow: "hidden", borderRadius: 4 }}>
            {steps.map(step => {
              const token = `--c-${hue.name}-${step}`;
              return (
                <div
                  key={token}
                  title={token}
                  onClick={() => copyToken(token)}
                  style={{
                    flex: 1,
                    minWidth: 0,
                    height: 36,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontVariantNumeric: "tabular-nums",
                    cursor: "pointer",
                    background: `var(${token})`,
                    color: step > 5 ? "#fff" : "#000",
                  }}
                >
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", padding: "0 2px" }}>
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function StylePaletteDemo() {
  return (
    <div style={{ color: "var(--c-sys-color-content-primary)" }}>
      <div style={{ margin: "16px 0 12px", fontSize: 16, fontWeight: 600 }}>Semantic color scale</div>
      <HueGrid hues={functionalHues} />
      <div style={{ margin: "16px 0 12px", fontSize: 16, fontWeight: 600 }}>Hue scale</div>
      <HueGrid hues={chromaticHues} />
    </div>
  );
}
