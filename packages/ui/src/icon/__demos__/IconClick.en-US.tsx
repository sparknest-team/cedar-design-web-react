import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function IconClick() {
  return (
    <CButton
      variant="text"
      shape="circle"
      aria-label="Confirm action"
      icon={<CIconCheckCircle />}
      onClick={() => Message.success("Click received")}
    />
  );
}
