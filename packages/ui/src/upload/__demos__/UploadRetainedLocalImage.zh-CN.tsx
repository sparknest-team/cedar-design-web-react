import { Activity, useState } from "react";

export default function UploadRetainedLocalImage() {
  const [hidden, setHidden] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <div>
        <CButton size="sm" variant="outline" onClick={() => setHidden((value) => !value)}>
          {hidden ? "恢复收据上传区" : "隐藏收据上传区"}
        </CButton>
      </div>
      <Activity mode={hidden ? "hidden" : "visible"}>
        <CUpload
          editMode="direct"
          aria-label="本地收据上传"
          listType="picture"
          accept="image/*"
          autoUpload={false}
          resolveType="object-url"
        />
      </Activity>
    </CSpace>
  );
}
