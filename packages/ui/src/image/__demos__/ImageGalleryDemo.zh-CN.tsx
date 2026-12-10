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
      <p>默认在 body 全屏预览；切换缓存图片不重复等待加载。</p>
      <CButton status="primary" size="sm" onClick={() => setOpen(true)}>
        打开预览组
      </CButton>
      <CImagePreviewGroup
        open={open}
        onOpenChange={setOpen}
        value={current}
        onValueChange={setCurrent}
        images={images}
        loop={false}
        previewedImgProps={{ alt: "猫" }}
      />
    </CSpace>
  );
}
