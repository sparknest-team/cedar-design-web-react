import { useState } from "react";

export default function PreviewEntry() {
  const [previewOpen, setPreviewOpen] = useState(false);
  return (
    <CSpace direction="column" size={16}>
      <CImage
        width="160"
        height="120"
        objectFit="cover"
        src="https://cedar.show/vue/cat.jpg"
        previewSrc="https://cedar.show/vue/cat2.jpg"
        alt="猫"
      />
      <CButton status="primary" size="sm" onClick={() => setPreviewOpen(true)}>
        打开预览
      </CButton>
      <CImage
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        width="160"
        height="120"
        objectFit="cover"
        src="https://cedar.show/vue/cat.jpg"
        previewProps={{ scaleStep: 1 }}
        alt="猫"
      />
    </CSpace>
  );
}
