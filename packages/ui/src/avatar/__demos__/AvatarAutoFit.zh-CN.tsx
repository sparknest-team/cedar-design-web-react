import { useState } from "react";
const labelStyle = {
  color: "var(--c-sys-color-content-tertiary)",
  fontSize: "var(--c-font-size-sm)",
};
export default function AvatarAutoFit() {
  const [text, setText] = useState("Cedar");
  return (
    <CSpace direction="column" size={16}>
      <CSpace align="center" size={16} wrap>
        <CSpace direction="column" align="center" size={8}>
          <CAvatar>{text}</CAvatar>
          <span style={labelStyle}>圆形 · 自适应</span>
        </CSpace>
        <CSpace direction="column" align="center" size={8}>
          <CAvatar shape="square">{text}</CAvatar>
          <span style={labelStyle}>方形 · 自适应</span>
        </CSpace>
        <CSpace direction="column" align="center" size={8}>
          <CAvatar autoFixFontSize={false}>{text}</CAvatar>
          <span style={labelStyle}>关闭自适应</span>
        </CSpace>
      </CSpace>
      <CInput
        value={text}
        onValueChange={(next) => setText(next ?? "")}
        style={{ width: "240px" }}
        placeholder="输入更长的文字看缩放"
        clearable
        aria-label="输入更长的文字看缩放"
      />
    </CSpace>
  );
}
