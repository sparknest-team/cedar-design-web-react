import { useState } from "react";
export default function ImagePreviewDemo() {
  const [open, setOpen] = useState(false);
  return (
    <CSpace direction="column" size={16}>
      <CButton status="primary" size="sm" onClick={() => setOpen(true)}>
        Open single image
      </CButton>
      <CImagePreview
        open={open}
        onOpenChange={setOpen}
        src="https://cedar.show/vue/cat.jpg"
        previewedImgProps={{ alt: "Cat" }}
      />
    </CSpace>
  );
}
