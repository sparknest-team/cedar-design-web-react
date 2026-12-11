import { Activity, useState } from "react";
const images = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
];
export default function ImageInteractionLifecycle() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(true);
  const [source, setSource] = useState(images[0]);
  const [presses, setPresses] = useState(0);
  return (
    <div>
      <CButton onClick={() => setOpen(true)}>打开预览</CButton>
      <CButton onClick={() => setActive(!active)}>停用与激活</CButton>
      <p>
        长按通知: {presses}. Cancel or deactivate; old input must not replay.
      </p>
      <Activity mode={active ? "visible" : "hidden"}>
        <CImagePreview
          open={open}
          onOpenChange={setOpen}
          src={source}
          interaction="touch"
          keyboard={true}
          onLongPress={() => setPresses((previous) => previous + 1)}
          previewedImgProps={{ alt: "猫" }}
          actions={
            <>
              {" "}
              <CImagePreviewAction
                name="换图"
                onClick={() =>
                  setSource((previous) =>
                    previous === images[0] ? images[1] : images[0],
                  )
                }
              >
                换图
              </CImagePreviewAction>
              <CImagePreviewAction name="停用" onClick={() => setActive(false)}>
                停用
              </CImagePreviewAction>{" "}
            </>
          }
        />
      </Activity>
    </div>
  );
}
