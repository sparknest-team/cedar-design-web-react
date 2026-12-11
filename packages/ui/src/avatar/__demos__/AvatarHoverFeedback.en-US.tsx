export default function AvatarHoverFeedback() {
  return (
    <CSpace direction="column" size={24}>
      <CSpace align="center" size={16} wrap>
        <CAvatar hoverable>H</CAvatar>
        <CAvatar
          hoverable
          imageUrl="https://cedar.show/vue/cat.jpg"
          alt="Zoom on hover"
        />
        <CAvatar hoverable shape="square">
          square
        </CAvatar>
      </CSpace>
      <CAvatarGroup>
        <CAvatar
          hoverable
          imageUrl="https://cedar.show/vue/cat.jpg"
          alt="User one"
          bordered
        />
        <CAvatar
          hoverable
          imageUrl="https://cedar.show/vue/cat2.jpg"
          alt="User two"
          bordered
        />
        <CAvatar
          hoverable
          imageUrl="https://cedar.show/vue/cat.jpg"
          alt="User three"
          bordered
        />
        <CAvatar hoverable bordered>
          +2
        </CAvatar>
      </CAvatarGroup>
    </CSpace>
  );
}
