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
        <CButton>限制为 120px</CButton>
      </CMenu>
      <CMenu
        popupMaxHeight={false}
        content={options.map((item) => (
          <CMenuOption key={item} label={item} />
        ))}
      >
        <CButton>不限制高度</CButton>
      </CMenu>
    </CSpace>
  );
}
