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
      <CSpace size={8} wrap>
        <CButton onClick={() => setOpen(true)}>Open</CButton>
        <CButton onClick={() => setActive(!active)}>Activate</CButton>
      </CSpace>
      <p>
        Long presses {presses}. Cancel or deactivate; old input must not replay.
      </p>
      <Activity mode={active ? "visible" : "hidden"}>
        <CImagePreview
          open={open}
          onOpenChange={setOpen}
          src={source}
          interaction="touch"
          keyboard={true}
          onLongPress={() => setPresses((previous) => previous + 1)}
          previewedImgProps={{ alt: "Cat" }}
          actions={
            <>
              <CImagePreviewAction
                name="Switch source"
                onClick={() =>
                  setSource((previous) =>
                    previous === images[0] ? images[1] : images[0],
                  )
                }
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
          }
        />
      </Activity>
    </div>
  );
}
