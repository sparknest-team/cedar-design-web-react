import { useState } from "react";

export default function PickupInstructions() {
  const [title, setTitle] = useState("Delivery instructions");
  return (
    <CTypography>
      <CTypography.Title heading={3} editable editText={title} onEditTextChange={setTitle} aria-label="Delivery instructions">
        {title}
      </CTypography.Title>
      <CTypography.Paragraph style={{ maxWidth: "20em" }} ellipsis={{ rows: 2, expandable: true, showTooltip: true }}>
        Show your pickup code at reception. If the desk is unattended, use the intercom on the right side of the lobby and verify the recipient’s name before collecting the parcel.
      </CTypography.Paragraph>
      <CTypography.Paragraph style={{ maxWidth: "16em" }} copyable
        ellipsis={{ css: true, rows: 1, showTooltip: { type: "popover" } }}>
        For an after-hours pickup, contact the duty officer in advance to confirm the entrance and collection time.
      </CTypography.Paragraph>
      <CTypography.Paragraph spacing="close">
        Pickup code <CTypography.Text code copyable copyText="4518">4518</CTypography.Text>
      </CTypography.Paragraph>
    </CTypography>
  );
}
