import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function TripPreview() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCarousel aria-label="行程预览" keyboard loop={false} height={160}
        previousButtonAriaLabel="上一站" nextButtonAriaLabel="下一站">
        <CCarousel.Item>出发</CCarousel.Item>
        <CCarousel.Item>到站</CCarousel.Item>
        <CCarousel.Item>返程</CCarousel.Item>
      </CCarousel>
    </CConfigProvider>
  );
}
