const paragraph =
  "A design is a plan or specification for the construction of an object or system or for the implementation of an activity or process, or the result of that plan or specification in the form of a prototype, product or process. The verb to design expresses the process of developing a design. The verb to design expresses the process of developing a design. A design is a plan or specification for the construction of an object or system or for the implementation of an activity or process, or the result of that plan or specification in the form of a prototype, product or process. The verb to design expresses the process of developing a design. The verb to design expresses the process of developing a design.";

export default function TypographyEllipsis() {
  return (
    <CTypography>
      <CTypography.Title heading={4} ellipsis>
        A design is a plan or specification for the construction of an object or system or for the
        implementation of an activity or process.
      </CTypography.Title>
      <CTypography.Paragraph ellipsis={{ rows: 2, showTooltip: true }}>
        {paragraph}
      </CTypography.Paragraph>
      <CTypography.Paragraph ellipsis={{ rows: 2, showTooltip: true, css: true }}>
        {paragraph}
      </CTypography.Paragraph>
      <CTypography.Paragraph
        ellipsis={{
          suffix: "--Cedar Design",
          rows: 2,
          expandable: true,
          showTooltip: {
            type: "popover",
            props: { contentStyle: { maxWidth: 500 } },
          },
        }}
        renderExpandNode={({ expanded }) => (expanded ? "Less" : "More")}
      >
        {paragraph}
      </CTypography.Paragraph>
      <CTypography.Paragraph
        ellipsis={{
          suffix: "--Cedar Design",
          rows: 3,
          expandable: true,
        }}
      >
        {paragraph}
      </CTypography.Paragraph>
    </CTypography>
  );
}
