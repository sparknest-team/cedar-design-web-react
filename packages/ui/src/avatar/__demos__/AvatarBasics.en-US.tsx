export default function AvatarBasics() {
  return (
    <CSpace align="center" size={16} wrap>
      <CAvatar>C</CAvatar>
      <CAvatar>CD</CAvatar>
      <CAvatar shape="square">Cedar</CAvatar>
      <CAvatar color="#00bebe">U</CAvatar>
      <CAvatar imageUrl="https://cedar.show/vue/cat.jpg" alt="A cat" />
    </CSpace>
  );
}
