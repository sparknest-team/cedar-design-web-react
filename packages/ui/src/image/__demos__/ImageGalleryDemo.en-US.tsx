import { useState } from "react";
const images = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
];
export default function ImageGalleryDemo() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(2);
  return (
    <CSpace direction="column" size={16}>
      <p>
        Defaults to body Open full screen. Cached images appear immediately when
        switching.
      </p>
      <CButton status="primary" size="sm" onClick={() => setOpen(true)}>
        Open preview group
      </CButton>
      <CImagePreviewGroup
        open={open}
        onOpenChange={setOpen}
        value={current}
        onValueChange={setCurrent}
        images={images}
        loop={false}
        previewedImgProps={{ alt: "Cat" }}
      />
    </CSpace>
  );
}
