import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CarouselKeyboard() {
  const [rtl, setRtl] = useState(false);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section>
        <CCheckbox checked={rtl} onChange={value => setRtl(value === true)}>从右到左</CCheckbox>
        <div dir={rtl ? "rtl" : "ltr"}>
          <CCarousel aria-label="键盘行程" height={128} keyboard loop={false}>
            <CCarousel.Item>启程</CCarousel.Item>
            <CCarousel.Item>到达</CCarousel.Item>
            <CCarousel.Item>返程</CCarousel.Item>
          </CCarousel>
        </div>
      </section>
    </CConfigProvider>
  );
}
