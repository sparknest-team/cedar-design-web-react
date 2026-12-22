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
        <CButton onClick={() => setOpen(true)}>Open</CButton>
        <CButton onClick={() => setActive(!active)}>Activate</CButton>
        <CButton onClick={() => setLoop(!loop)}>Loop</CButton>
        <CButton
          onClick={() => setImages((previous) => [...previous].reverse())}
        >
          Replace images
        </CButton>
      </CSpace>
      <p>
        Current {current}. Navigate across the loop edge; deactivate, close or
        replace images. Old work must not replay.
      </p>
      <Activity mode={active ? "visible" : "hidden"}>
        <CImagePreviewGroup
          open={open}
          onOpenChange={setOpen}
          value={current}
          onValueChange={setCurrent}
          images={images}
          loop={loop}
          previewedImgProps={{ alt: "Cat" }}
          actions={() => (
            <>
              <CImagePreviewAction
                name="Replace images"
                onClick={() => setImages((previous) => [...previous].reverse())}
              >
                Change image
              </CImagePreviewAction>
              <CImagePreviewAction
                name="Deactivate"
                onClick={() => setActive(false)}
              >
                Deactivate
              </CImagePreviewAction>
            </>
          )}
        />
      </Activity>
    </div>
  );
}
