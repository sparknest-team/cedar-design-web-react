export default function AvatarHoverFeedback() {
  return (
    <CSpace direction="column" size={24}>
      <CSpace align="center" size={16} wrap>
        <CAvatar hoverable>H</CAvatar>
        <CAvatar
          hoverable
          imageUrl="https://cedar.show/vue/cat.jpg"
          alt="悬停放大"
        />
        <CAvatar hoverable shape="square">
          方
        </CAvatar>
      </CSpace>
      <CAvatarGroup>
        <CAvatar
          hoverable
          imageUrl="https://cedar.show/vue/cat.jpg"
          alt="用户一"
          bordered
        />
        <CAvatar
          hoverable
          imageUrl="https://cedar.show/vue/cat2.jpg"
          alt="用户二"
          bordered
        />
        <CAvatar
          hoverable
          imageUrl="https://cedar.show/vue/cat.jpg"
          alt="用户三"
          bordered
        />
        <CAvatar hoverable bordered>
          +2
        </CAvatar>
      </CAvatarGroup>
    </CSpace>
  );
}
