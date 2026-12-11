export default function DragAndDrop() {
  return <CUpload aria-label="图片附件" draggable multiple accept="image/*" listType="picture"
    autoUpload={false} />;
}
