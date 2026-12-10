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
      <TruncatedText>Parting is hard when the east wind fades and the flowers fall. The silkworm spins its thread; the candle burns through the night. At dawn the mirror catches light; at night the moon shines cold. The road to the mountain is short; a bluebird carries the message.</TruncatedText>
      <TruncatedText>No overflow</TruncatedText>
    </CSpace>
  );
}
