const selected = [{ value: "alice", label: "Alice", department: "Design" }];

export default function InputTagCustomLabel() {
  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>Format selected text</p>
      <CInputTag
        aria-label="Format selected text"
        defaultValue={["alice"]}
        options={selected}
        formatLabel={(item: { label?: string; department?: string }) => `${item.label} · ${item.department}`}
      />
      <p style={{ margin: 0 }}>Customize selected content</p>
      <CInputTag
        aria-label="Customize selected content"
        defaultValue={["alice"]}
        options={selected}
        renderLabel={(data: { label?: string; department?: string }) => (
          <>
            <strong>{data.label}</strong> · {data.department}
          </>
        )}
      />
    </CSpace>
  );
}
