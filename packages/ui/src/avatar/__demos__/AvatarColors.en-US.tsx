export default function AvatarColors() {
  return (
    <CSpace align="center" size={16} wrap>
      <CAvatar color="var(--c-sys-color-status-warning)">Fire</CAvatar>
      <CAvatar color="var(--c-sys-color-status-danger)">Cedar</CAvatar>
      <CAvatar color="#00bebe">CD</CAvatar>
      <CAvatar color="#7b61ff" shape="square">
        A
      </CAvatar>
      <CAvatar bordered>B</CAvatar>
      <CAvatar bordered borderColor="#00bebe" color="#e6fffb">
        C
      </CAvatar>
    </CSpace>
  );
}
