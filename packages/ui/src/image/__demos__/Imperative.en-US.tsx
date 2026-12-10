import { useRef } from "react";
import {
  previewImage,
  type ImagePreviewHandle,
} from "@cedar-design/ui-react/image";
const images = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
];
export default function Imperative() {
  const handle = useRef<ImagePreviewHandle | undefined>(undefined);
  return (
    <CSpace size={12} wrap>
      <CButton
        status="primary"
        size="sm"
        onClick={() => previewImage(images[0])}
      >
        Preview one image
      </CButton>
      <CButton
        status="primary"
        size="sm"
        onClick={() => {
          handle.current = previewImage({ images, value: 1 });
        }}
      >
        Preview multiple images
      </CButton>
      <CButton size="sm" onClick={() => handle.current?.next()}>
        Next image
      </CButton>
      <CButton size="sm" onClick={() => handle.current?.close()}>
        Close
      </CButton>
    </CSpace>
  );
}
