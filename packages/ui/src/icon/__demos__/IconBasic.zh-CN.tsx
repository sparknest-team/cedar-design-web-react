import { IconProvider } from "@cedar-design/ui-react/icon";

const icons = {IconCheckCircle: CIconCheckCircle};

export default function IconBasic() {
  return (
    <IconProvider icons={icons}>
      <p><CIcon name="check-circle" aria-hidden="true" /> 订单已核对</p>
      <p><CIconInfoCircle title="配送信息" /> 请核对配送地址。</p>
    </IconProvider>
  );
}
