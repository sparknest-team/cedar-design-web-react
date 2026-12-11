export default function Reviewers() {
  return (
    <section>
      <CAvatarGroup maxCount={2} size={40} shape="circle" maxPopoverProps={{ title: "其他审核人" }}>
        <CAvatar>小林</CAvatar><CAvatar>小周</CAvatar><CAvatar>小吴</CAvatar>
      </CAvatarGroup>
      <CPopover title="审核状态" content="正在等待反馈。">
        <button type="button">查看状态</button>
      </CPopover>
    </section>
  );
}
