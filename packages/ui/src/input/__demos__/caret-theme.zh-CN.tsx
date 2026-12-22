import { useId, useState, type CSSProperties } from "react";

export default function CaretTheme() {
  const id = useId();
  const [color, setColor] = useState("#16785e");
  const caretStyle = { "--c-input-caret-color": color } as CSSProperties;

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="自定义颜色"
        value={color}
        options={[
          { label: "绿色", value: "#16785e" },
          { label: "红色", value: "#b93a4b" },
        ]}
        onValueChange={next => setColor(String(next))}
      />
      <div>
        <label htmlFor={id + "-default"}>{"默认光标"}</label>
        <CInput id={id + "-default"} defaultValue={"库存编码"} />
      </div>
      <div>
        <label htmlFor={id + "-custom"}>{"自定义光标"}</label>
        <CInput id={id + "-custom"} defaultValue="A-102" style={caretStyle} />
      </div>
    </div>
  );
}
