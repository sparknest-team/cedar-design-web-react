import { useState } from "react";

export default function Loading() {
  const [timestamp, setTimestamp] = useState("");
  return (
    <>
      <style>
        {
          "@keyframes image-demo-loader { from { background-position:100% 50%; } to { background-position:0 50%; } }"
        }
      </style>
      <CSpace direction="column" size={16}>
        <CButton
          status="primary"
          size="sm"
          onClick={() => setTimestamp(String(Date.now()))}
        >
          Reload
        </CButton>
        <CSpace size={16} wrap>
          <CImage
            width="160"
            height="160"
            showLoader
            src={`https://cedar.show/vue/cat.jpg?reload=${timestamp}`}
            previewDisabled
            alt="Cat"
          />
          <CImage
            width="160"
            height="160"
            src={`https://cedar.show/vue/cat.jpg?reload=${timestamp}`}
            previewDisabled
            alt="Cat"
            loader={
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  background:
                    "linear-gradient(-60deg, var(--c-sys-color-fill-subtle) 25%, var(--c-sys-color-fill-default) 40%, var(--c-sys-color-fill-subtle) 55%)",
                  backgroundSize: "400% 100%",
                  animation:
                    "image-demo-loader 1.5s cubic-bezier(0.34, 0.69, 0.1, 1) infinite",
                }}
              />
            }
          />
          <CImage
            width="160"
            height="160"
            src={`https://cedar.show/vue/cat.jpg?reload=${timestamp}`}
            previewDisabled
            alt="Cat"
            loader={
              <CImage
                width="100%"
                height="100%"
                objectFit="cover"
                previewDisabled
                imgProps={{ style: { filter: "blur(5px)" } }}
                src="https://cedar.show/vue/cat2.jpg"
                alt=""
              />
            }
          />
        </CSpace>
      </CSpace>
    </>
  );
}
