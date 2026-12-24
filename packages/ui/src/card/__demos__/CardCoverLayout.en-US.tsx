const imageSrc = "https://cedar.show/vue/cat.jpg";
const directions = ["column", "row", "row-reverse"] as const;

export default function CardCoverLayout() {
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      {directions.map(direction => (
        <CCard
          key={direction}
          direction={direction}
          title={direction}
          imageSrc={imageSrc}
          imageAlt="Cat"
          imageHeight={120}
          imageWidth={direction === "column" ? "100%" : 100}
          imageFit="cover"
        >
          Card content
        </CCard>
      ))}
      <CCard
        title="Custom cover"
        cover={<CImage src={imageSrc} alt="Cat" width="100%" height={120} objectFit="cover" previewDisabled />}
      >
        Cover slot overrides the image.
      </CCard>
    </CSpace>
  );
}
