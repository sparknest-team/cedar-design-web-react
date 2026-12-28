const items = [
  {
    initial: "B",
    title: "北京字节跳动科技有限公司",
    description: "北京字节跳动科技有限公司是一家位于中国的科技企业。",
  },
  {
    initial: "T",
    title: "北京头条科技有限公司",
    description: "今日头条是字节跳动旗下的通用信息平台。",
  },
  {
    initial: "V",
    title: "北京火山引擎科技有限公司",
    description: "火山引擎提供云计算与 AI 基础设施服务。",
  },
];

export default function ListPrefixSuffix() {
  return (
    <CList>
      {items.map(item => (
        <CListItem
          key={item.title}
          prefix={<CAvatar shape="square">{item.initial}</CAvatar>}
          suffix={<CButton size="sm">编辑</CButton>}
        >
          <div style={{ fontWeight: "var(--c-font-weight-500)" }}>{item.title}</div>
          <div style={{ marginTop: 4, color: "var(--c-sys-color-content-secondary)" }}>{item.description}</div>
        </CListItem>
      ))}
    </CList>
  );
}
