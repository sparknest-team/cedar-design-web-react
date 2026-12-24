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
          imageAlt="猫咪"
          imageHeight={120}
          imageWidth={direction === "column" ? "100%" : 100}
          imageFit="cover"
        >
          卡片正文内容
        </CCard>
      ))}
      <CCard
        title="自定义封面"
        cover={<CImage src={imageSrc} alt="猫咪" width="100%" height={120} objectFit="cover" previewDisabled />}
      >
        cover 属性优先于 imageSrc 图片。
      </CCard>
    </CSpace>
  );
}
