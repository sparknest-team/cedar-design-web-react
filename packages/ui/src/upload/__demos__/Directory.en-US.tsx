import { useState } from "react";
import type { UploadFileItem } from "@cedar-design/ui-react/upload";

export default function Directory() {
  const [files, setFiles] = useState<UploadFileItem[]>([]);

  return (
    <CSpace direction="column">
      <p>
        Select a folder to list its files locally. Directory support depends on the browser and device; multiple
        selection is available as a fallback.
      </p>
      <p>Select a directory</p>
      <CUpload value={files} onValueChange={setFiles} directory multiple />
      <p>Select multiple files</p>
      <CUpload multiple />
    </CSpace>
  );
}
