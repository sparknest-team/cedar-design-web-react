import { useTooltip } from "@cedar-design/ui-react/tooltip";
import "@cedar-design/ui-react/tooltip/style";

function TruncatedText({ children }: { children: string }) {
  const hint = useTooltip({ ellipsis: true });
  return (
    <>
      <div {...hint.referenceProps} tabIndex={0} style={{ width: 100 }}>{children}</div>
      {hint.tooltip}
    </>
  );
}

export default function TooltipDemo() {
  return (
    <CSpace wrap>
      <TruncatedText>相见时难别亦难，东风无力百花残。 春蚕到死丝方尽，蜡炬成灰泪始干。 晓镜但愁云鬓改，夜吟应觉月光寒。 蓬山此去无多路，青鸟殷勤为探看。</TruncatedText>
      <TruncatedText>没溢出</TruncatedText>
    </CSpace>
  );
}
