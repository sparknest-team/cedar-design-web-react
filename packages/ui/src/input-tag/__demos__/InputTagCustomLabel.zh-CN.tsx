const selected = [{ value: "alice", label: "Alice", department: "设计" }];

export default function InputTagCustomLabel() {
  return (
    <CSpace direction="column" style={{ width: "100%" }} size={12}>
      <p style={{ margin: 0 }}>格式化文字</p>
      <CInputTag
        aria-label="格式化文字"
        defaultValue={["alice"]}
        options={selected}
        formatLabel={(item: { label?: string; department?: string }) => `${item.label} · ${item.department}`}
      />
      <p style={{ margin: 0 }}>自定义内容</p>
      <CInputTag
        aria-label="自定义内容"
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
