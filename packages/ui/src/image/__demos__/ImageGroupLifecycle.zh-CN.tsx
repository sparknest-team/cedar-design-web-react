import { Activity, useState } from "react";

export default function ImageGroupLifecycle() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(1);
  const [active, setActive] = useState(true);
  const [loop, setLoop] = useState(true);
  const [images, setImages] = useState([
    "https://cedar.show/vue/cat.jpg",
    "https://cedar.show/vue/cat2.jpg",
  ]);
  return (
    <div>
      <CSpace size={8} wrap>
        <CButton onClick={() => setOpen(true)}>打开</CButton>
        <CButton onClick={() => setActive(!active)}>停用与激活</CButton>
        <CButton onClick={() => setLoop(!loop)}>循环</CButton>
        <CButton
          onClick={() => setImages((previous) => [...previous].reverse())}
        >
          等长换图
        </CButton>
      </CSpace>
      <p>
        当前: {current}。跨循环边界翻页、停用、关闭或替换图片时，旧操作不会重放。
      </p>
      <Activity mode={active ? "visible" : "hidden"}>
        <CImagePreviewGroup
          open={open}
          onOpenChange={setOpen}
          value={current}
          onValueChange={setCurrent}
          images={images}
          loop={loop}
          previewedImgProps={{ alt: "猫" }}
          actions={() => (
            <>
              <CImagePreviewAction
                name="换图"
                onClick={() => setImages((previous) => [...previous].reverse())}
              >
                换图
              </CImagePreviewAction>
              <CImagePreviewAction
                name="停用"
                onClick={() => setActive(false)}
              >
                停用
              </CImagePreviewAction>
            </>
          )}
        />
      </Activity>
    </div>
  );
}
