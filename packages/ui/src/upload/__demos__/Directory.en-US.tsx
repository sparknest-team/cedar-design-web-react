export default function Directory() {
  return (
    <CSpace direction="column" size={12}>
      <p style={{ margin: 0 }}>Files are read locally. You can also select individual files below.</p>
      <p style={{ margin: 0 }}>Select a folder</p>
      <CUpload aria-label="Choose an attachment directory" directory multiple autoUpload={false} resolveType="file" />
      <p style={{ margin: 0 }}>Select multiple files</p>
      <CUpload aria-label="Choose multiple attachments" multiple autoUpload={false} resolveType="file" />
    </CSpace>
  );
}
