import { IconProvider } from "@cedar-design/ui-react/icon";

const icons = {IconCheckCircle: CIconCheckCircle};

export default function IconBasic() {
  return (
    <IconProvider icons={icons}>
      <p><CIcon name="check-circle" aria-hidden="true" /> Order checked</p>
      <p><CIconInfoCircle title="Delivery information" /> Check the delivery address.</p>
    </IconProvider>
  );
}
