import { useRef } from "react";
import {
  previewImage,
  type ImagePreviewExpose,
} from "@cedar-design/ui-react/image";
const images = [
  "https://cedar.show/vue/cat.jpg",
  "https://cedar.show/vue/cat2.jpg",
];
export default function Imperative() {
  const handle = useRef<ImagePreviewExpose | undefined>(undefined);
  return (
    <CSpace size={12} wrap>
      <CButton
        status="primary"
        size="sm"
        onClick={() => previewImage(images[0])}
      >
        预览单图
      </CButton>
      <CButton
        status="primary"
        size="sm"
        onClick={() => {
          handle.current = previewImage({ images, value: 1 });
        }}
      >
        预览多图
      </CButton>
      <CButton size="sm" onClick={() => handle.current?.next()}>
        下一张
      </CButton>
      <CButton size="sm" onClick={() => handle.current?.close()}>
        关闭
      </CButton>
    </CSpace>
  );
}
