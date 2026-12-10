export default function ResizeBoxBasic() {
  return (
    <div>
      <CResizeBox
        directions={["right", "bottom"]}
        style={{ width: 500, height: 200, minWidth: 100, maxWidth: "100%", textAlign: "center" }}
      >
        <CTypography.Paragraph>
          We are building the future of content discovery and creation.
        </CTypography.Paragraph>
        <CDivider />
        <CTypography.Paragraph>
          ByteDance's content platforms enable people to enjoy content powered by AI technology. We inform,
          entertain, and inspire people across language, culture and geography.
        </CTypography.Paragraph>
        <CDivider>ByteDance</CDivider>
        <CTypography.Paragraph>Yiming Zhang is the founder and CEO of ByteDance.</CTypography.Paragraph>
      </CResizeBox>
    </div>
  );
}
