export default function DragAndDrop() {
  return <CUpload aria-label="Image attachments" draggable multiple accept="image/*" listType="picture" autoUpload={false} />;
}
