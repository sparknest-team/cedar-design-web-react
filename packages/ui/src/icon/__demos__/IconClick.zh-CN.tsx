import Message from "@cedar-design/ui-react/message";
import "@cedar-design/ui-react/message/style";

export default function IconClick() {
  return (
    <CButton
      variant="text"
      shape="circle"
      aria-label="确认操作"
      icon={<CIconCheckCircle />}
      onClick={() => Message.success("点击成功")}
    />
  );
}
