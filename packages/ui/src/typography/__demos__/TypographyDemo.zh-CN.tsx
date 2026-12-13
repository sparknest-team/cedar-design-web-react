export default function TypographyBasic() {
  return (
    <CTypography>
      <CTypography.Title>Design system</CTypography.Title>
      <CTypography.Paragraph>
        A design is a plan or specification for the construction of an object or system or for the
        implementation of an activity or process, or the result of that plan or specification in the
        form of a prototype, product or process. The verb to design expresses the process of
        developing a design.
      </CTypography.Paragraph>
      <CTypography.Paragraph>
        In some cases, the direct construction of an object without an explicit prior plan (such as
        in craftwork, some engineering, coding, and graphic design) may also be considered{" "}
        <CTypography.Text bold>to be a design activity.</CTypography.Text>
      </CTypography.Paragraph>
      <CTypography.Title heading={2}>Cedar Design</CTypography.Title>
      <CTypography.Paragraph>
        The component library defines a set of default particle variables, and a custom theme is to{" "}
        <CTypography.Text mark>customize</CTypography.Text> and{" "}
        <CTypography.Text underline>overwrite</CTypography.Text> this variable list.
      </CTypography.Paragraph>
      <CTypography.Paragraph blockquote>
        A design is a plan or specification for the construction of an object or system or for the
        implementation of an activity or process, or the result of that plan or specification in the
        form of a <CTypography.Text code>prototype</CTypography.Text>,{" "}
        <CTypography.Text code>product</CTypography.Text> or{" "}
        <CTypography.Text code>process</CTypography.Text>. The verb to design expresses the process
        of developing a design.
      </CTypography.Paragraph>
      <CTypography.Paragraph mark underline delete>
        A design is a plan or specification for the construction of an object or system or for the
        implementation of an activity or process.
      </CTypography.Paragraph>
      <CTypography.Paragraph>
        <ul>
          <li>
            Architectural blueprints
            <ul>
              <li>Architectural blueprints</li>
            </ul>
          </li>
          <li>Engineering drawings</li>
          <li>Business processes</li>
        </ul>
      </CTypography.Paragraph>
      <CTypography.Paragraph>
        <ol>
          <li>Architectural blueprints</li>
          <li>Engineering drawings</li>
          <li>Business processes</li>
        </ol>
      </CTypography.Paragraph>
    </CTypography>
  );
}
