const cardStyles = `
.cedar-demo-checkbox-card {
  padding: 10px 16px;
  border: 1px solid var(--c-sys-color-border-default);
  border-radius: 4px;
  width: 250px;
  box-sizing: border-box;
}

.cedar-demo-checkbox-card-mask {
  height: 14px;
  width: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 2px;
  border: 1px solid var(--c-sys-color-border-default);
  box-sizing: border-box;
}

.cedar-demo-checkbox-card-mask-dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
}

.cedar-demo-checkbox-card-title {
  color: var(--c-sys-color-content-primary);
  font-size: 14px;
  font-weight: bold;
  margin-bottom: 8px;
}

.cedar-demo-checkbox-card:hover,
.cedar-demo-checkbox-card-checked,
.cedar-demo-checkbox-card:hover .cedar-demo-checkbox-card-mask,
.cedar-demo-checkbox-card-checked .cedar-demo-checkbox-card-mask {
  border-color: var(--c-primary-6);
}

.cedar-demo-checkbox-card-checked {
  background-color: var(--c-color-primary-light-1);
}

.cedar-demo-checkbox-card:hover .cedar-demo-checkbox-card-title,
.cedar-demo-checkbox-card-checked .cedar-demo-checkbox-card-title {
  color: var(--c-primary-6);
}

.cedar-demo-checkbox-card-checked .cedar-demo-checkbox-card-mask-dot {
  background-color: var(--c-primary-6);
}
`;

export default function TagAndCard() {
  return <>
    <style>{cardStyles}</style>
    <CCheckbox.Group defaultValue={["1"]}>
      {["1", "2", "3"].map(value =>
        <CCheckbox key={value} value={value} renderCheckbox={({ checked }) =>
          <CTag value={checked} checkable>This is a tag checkbox {value}</CTag>} />)}
    </CCheckbox.Group>
    <div style={{ marginTop: 20 }}>
      <CCheckbox.Group defaultValue={[1]}>
        {[1, 2].map(value => <CCheckbox key={value} value={value} renderCheckbox={({ checked }) =>
          <CSpace wrap align="flex-start" className={checked ? "cedar-demo-checkbox-card cedar-demo-checkbox-card-checked" : "cedar-demo-checkbox-card"}>
            <div className="cedar-demo-checkbox-card-mask"><div className="cedar-demo-checkbox-card-mask-dot" /></div>
            <div>
              <div className="cedar-demo-checkbox-card-title">Checkbox Card {value}</div>
              <span>this is a text</span>
            </div>
          </CSpace>} />)}
      </CCheckbox.Group>
    </div>
  </>;
}
