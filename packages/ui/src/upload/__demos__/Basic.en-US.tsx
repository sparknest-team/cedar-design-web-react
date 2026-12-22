import { useState } from "react";
import type { UploadFileItem } from "@cedar-design/ui-react/upload";

export default function Basic() {
  const [files, setFiles] = useState<UploadFileItem[]>([]);
  return <CUpload value={files} onValueChange={setFiles} multiple />;
}
