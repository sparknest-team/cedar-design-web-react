const positions = [
  { placement: "top-start", label: "TL", top: 0, left: 70 },
  { placement: "top", label: "TOP", top: 0, left: 180 },
  { placement: "top-end", label: "TR", top: 0, left: 290 },
  { placement: "bottom-start", label: "BL", top: 240, left: 70 },
  { placement: "bottom", label: "BOTTOM", top: 240, left: 180 },
  { placement: "bottom-end", label: "BR", top: 240, left: 290 },
  { placement: "left-start", label: "LT", top: 60, left: 10 },
  { placement: "left", label: "LEFT", top: 120, left: 10 },
  { placement: "left-end", label: "LB", top: 180, left: 10 },
  { placement: "right-start", label: "RT", top: 60, left: 350 },
  { placement: "right", label: "RIGHT", top: 120, left: 350 },
  { placement: "right-end", label: "RB", top: 180, left: 350 },
] as const;

export default function TooltipPlacement() {
  return (
    <div style={{ position: "relative", width: 440, height: 280 }}>
      {positions.map(({ placement, label, top, left }) => (
        <CTooltip key={placement} content="This is a Tooltip" placement={placement}>
          <CButton style={{ position: "absolute", width: 100, top, left }}>{label}</CButton>
        </CTooltip>
      ))}
    </div>
  );
}
