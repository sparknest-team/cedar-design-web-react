const cardStyles = `
.cedar-demo-radio-card {
  padding: 10px 16px;
  border: 1px solid var(--c-sys-color-border-default);
  border-radius: 4px;
  width: 250px;
  box-sizing: border-box;
}

.cedar-demo-radio-card-mask {
  height: 14px;
  width: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 100%;
  border: 1px solid var(--c-sys-color-border-default);
  box-sizing: border-box;
}

.cedar-demo-radio-card-mask-dot {
  width: 8px;
  height: 8px;
  border-radius: 100%;
}

.cedar-demo-radio-card-title {
  color: var(--c-sys-color-content-primary);
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 8px;
}

.cedar-demo-radio-card:hover,
.cedar-demo-radio-card-checked,
.cedar-demo-radio-card:hover .cedar-demo-radio-card-mask,
.cedar-demo-radio-card-checked .cedar-demo-radio-card-mask {
  border-color: var(--c-primary-6);
}

.cedar-demo-radio-card-checked {
  background-color: var(--c-color-primary-light-1);
}

.cedar-demo-radio-card:hover .cedar-demo-radio-card-title,
.cedar-demo-radio-card-checked .cedar-demo-radio-card-title {
  color: var(--c-primary-6);
}

.cedar-demo-radio-card-checked .cedar-demo-radio-card-mask-dot {
  background-color: var(--c-primary-6);
}
`;

export default function TagAndCard() {
  return <>
    <style>{cardStyles}</style>
    <CRadio.Group defaultValue="1">
      {["1", "2", "3"].map(value =>
        <CRadio key={value} value={value} renderRadio={({ checked }) =>
          <CTag value={checked} checkable>This is a tag radio {value}</CTag>} />)}
    </CRadio.Group>
    <div style={{ marginTop: 20 }}>
      <CRadio.Group>
        {[1, 2].map(value => <CRadio key={value} value={value} renderRadio={({ checked }) =>
          <CSpace wrap align="flex-start" className={checked ? "cedar-demo-radio-card cedar-demo-radio-card-checked" : "cedar-demo-radio-card"}>
            <div className="cedar-demo-radio-card-mask"><div className="cedar-demo-radio-card-mask-dot" /></div>
            <div>
              <div className="cedar-demo-radio-card-title">radio Card {value}</div>
              <div>this is a text</div>
            </div>
          </CSpace>} />)}
      </CRadio.Group>
    </div>
  </>;
}
