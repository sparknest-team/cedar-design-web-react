import { Activity, useState } from "react";

export default function UploadRetainedLocalImage() {
  const [hidden, setHidden] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <div>
        <CButton size="sm" variant="outline" onClick={() => setHidden((value) => !value)}>
          {hidden ? "Show receipt upload" : "Hide receipt upload"}
        </CButton>
      </div>
      <Activity mode={hidden ? "hidden" : "visible"}>
        <CUpload
          editMode="direct"
          aria-label="Local receipt upload"
          listType="picture"
          accept="image/*"
          autoUpload={false}
          resolveType="object-url"
        />
      </Activity>
    </CSpace>
  );
}
