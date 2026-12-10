export default function Reviewers() {
  return (
    <section>
      <CAvatarGroup maxCount={2} size={40} shape="circle" maxPopoverProps={{ title: "More reviewers" }}>
        <CAvatar>Ada</CAvatar><CAvatar>Kai</CAvatar><CAvatar>Jo</CAvatar>
      </CAvatarGroup>
      <CPopover title="Review status" content="Waiting for feedback.">
        <button type="button">View status</button>
      </CPopover>
    </section>
  );
}
