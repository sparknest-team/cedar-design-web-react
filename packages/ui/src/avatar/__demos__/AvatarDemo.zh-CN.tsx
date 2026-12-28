import { useState } from "react";
const labelStyle = {
  color: "var(--c-sys-color-content-tertiary)",
  fontSize: "var(--c-font-size-sm)",
};
export default function AvatarDemo() {
  const [last, setLast] = useState("");
  return (
    <CSpace align="flex-end" size={32} wrap>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar
          imageUrl="https://cedar.show/vue/cat.jpg"
          alt="头像"
          triggerAriaLabel="编辑头像"
          size={56}
          onClick={() => setLast("button")}
          triggerIcon={<>+</>}
        />
        <span style={labelStyle}>
          {last === "button" ? "click · button" : 'trigger-type="button"'}
        </span>
      </CSpace>
      <CSpace direction="column" align="center" size={8}>
        <CAvatar
          imageUrl="https://cedar.show/vue/cat2.jpg"
          alt="头像"
          triggerAriaLabel="更换头像"
          size={56}
          triggerType="overlay"
          onClick={() => setLast("overlay")}
          triggerIcon={<>+</>}
        />
        <span style={labelStyle}>
          {last === "overlay" ? "click · overlay" : 'trigger-type="overlay"'}
        </span>
      </CSpace>
    </CSpace>
  );
}
