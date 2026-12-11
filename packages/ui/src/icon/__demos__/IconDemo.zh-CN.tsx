import { useState } from "react";
import { IconProvider } from "@cedar-design/ui-react/icon";

const icons = {
  IconInTransit: () => <span aria-hidden="true">🚚</span>,
  IconDelivered: () => <span aria-hidden="true">📦</span>,
};

export default function DeliveryStatus() {
  const [delivered, setDelivered] = useState(false);
  return (
    <IconProvider icons={icons}>
      <CSpace align="center" size={16}>
        <CIcon
          role="img"
          aria-label={delivered ? "已送达" : "配送中"}
          name={delivered ? "delivered" : "in-transit"}
          transition={160}
          size={24}
        />
        <CButton size="sm" onClick={() => setDelivered((value) => !value)}>
          切换配送状态
        </CButton>
      </CSpace>
    </IconProvider>
  );
}
