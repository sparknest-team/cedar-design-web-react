const items = [
  {
    initial: "B",
    title: "Beijing Bytedance Technology Co., Ltd.",
    description: "Beijing ByteDance Technology Co., Ltd. is an enterprise located in China.",
  },
  {
    initial: "T",
    title: "Beijing Toutiao Technology Co., Ltd.",
    description: "Toutiao is a content platform under ByteDance.",
  },
  {
    initial: "V",
    title: "Beijing Volcengine Technology Co., Ltd.",
    description: "Volcengine provides cloud and AI infrastructure.",
  },
];

export default function ListPrefixSuffix() {
  return (
    <CList>
      {items.map(item => (
        <CListItem
          key={item.title}
          prefix={<CAvatar shape="square">{item.initial}</CAvatar>}
          suffix={<CButton size="sm">Edit</CButton>}
        >
          <div style={{ fontWeight: "var(--c-font-weight-500)" }}>{item.title}</div>
          <div style={{ marginTop: 4, color: "var(--c-sys-color-content-secondary)" }}>{item.description}</div>
        </CListItem>
      ))}
    </CList>
  );
}
