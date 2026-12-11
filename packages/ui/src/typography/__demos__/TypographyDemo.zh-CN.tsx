import { useState } from "react";

export default function PickupInstructions() {
  const [title, setTitle] = useState("配送说明");
  return (
    <CTypography>
      <CTypography.Title heading={3} editable editText={title} onEditTextChange={setTitle} aria-label="配送说明">
        {title}
      </CTypography.Title>
      <CTypography.Paragraph style={{ maxWidth: "20em" }} ellipsis={{ rows: 2, expandable: true, showTooltip: true }}>
        请在前台出示取件码。若前台无人值守，请使用大厅右侧的对讲机联系值班人员，并在领取包裹前核对收件人姓名。
      </CTypography.Paragraph>
      <CTypography.Paragraph style={{ maxWidth: "16em" }} copyable
        ellipsis={{ css: true, rows: 1, showTooltip: { type: "popover" } }}>
        如需在非营业时间取件，请提前联系值班人员，确认入口和取件时间。
      </CTypography.Paragraph>
      <CTypography.Paragraph spacing="close">
        取件码 <CTypography.Text code copyable copyText="4518">4518</CTypography.Text>
      </CTypography.Paragraph>
    </CTypography>
  );
}
