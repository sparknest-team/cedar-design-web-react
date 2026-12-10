import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

const variants = ["default", "standard", "text", "outline", "tonal"] as const;

export default function MessageVariants() {
  return <CSpace wrap>
    {variants.map(variant => (
      <CButton key={variant} onClick={() => Message.success({ variant, content: "Changes saved" })}>{variant}</CButton>
    ))}
  </CSpace>;
}
