const options = Array.from({ length: 8 }, (_, index) => `Option ${index + 1}`);

export default function NestedMenuHeight() {
  return (
    <CSpace wrap>
      <CMenu
        popupMaxHeight={120}
        content={options.map((item) => (
          <CMenuOption key={item} label={item} />
        ))}
      >
        <CButton>Limit to 120px</CButton>
      </CMenu>
      <CMenu
        popupMaxHeight={false}
        content={options.map((item) => (
          <CMenuOption key={item} label={item} />
        ))}
      >
        <CButton>Unlimited height</CButton>
      </CMenu>
    </CSpace>
  );
}
