import { useState } from "react";

const seal = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="20"><rect width="48" height="20" rx="3" fill="#2369ab"/><path d="m7 10 4 4 8-9" fill="none" stroke="white" stroke-width="3"/></svg>'
);

export default function ShipmentManifest() {
  const [repeat, setRepeat] = useState(true);
  const [image, setImage] = useState(false);
  const [grayscale, setGrayscale] = useState(false);
  const [rotated, setRotated] = useState(true);
  return (
    <>
      <CSpace wrap size={12}>
        <CCheckbox checked={repeat} onValueChange={checked => setRepeat(checked === true)}>
          重复水印
        </CCheckbox>
        <CCheckbox checked={image} onValueChange={checked => setImage(checked === true)}>
          使用验货章
        </CCheckbox>
        <CCheckbox checked={grayscale} onValueChange={checked => setGrayscale(checked === true)}>
          灰度
        </CCheckbox>
        <CCheckbox checked={rotated} onValueChange={checked => setRotated(checked === true)}>
          旋转水印
        </CCheckbox>
      </CSpace>
      <CWatermark image={image ? seal : undefined} grayscale={grayscale} rotate={rotated ? -22 : 0} content="内部预览" repeat={repeat} style={{minHeight: 180}}>
        <h3>发货清单</h3>
      </CWatermark>
    </>
  );
}
