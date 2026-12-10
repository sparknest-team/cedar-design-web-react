import { cedarZhCN } from "@cedar-design/ui-react/locale";

const chapters = ["出发", "到站", "返程"];

export default function CarouselChapterLinks() {
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCarousel aria-label="章节预览" showArrow="never" indicatorPosition="outer" height={150} keyboard
        renderIndicator={({ slideNumber, length, to }) => (
          <nav aria-label="选择章节" style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
            {chapters.slice(0, length).map((chapter, index) => (
              <CButton key={chapter} aria-current={slideNumber === index + 1 ? "step" : undefined}
                onClick={() => to(index + 1)}>
                {chapter}
              </CButton>
            ))}
          </nav>
        )}>
        {chapters.map(chapter => <CCarousel.Item key={chapter}>
          <div style={{ height: "100%", display: "grid", placeItems: "center", background: "Canvas", color: "CanvasText" }}>{chapter}</div>
        </CCarousel.Item>)}
      </CCarousel>
    </CConfigProvider>
  );
}
