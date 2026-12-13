import { Activity, useState } from "react";

export default function TypographyLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [copies, setCopies] = useState(0);

  return (
    <div>
      <CSpace wrap size={8}>
        <CButton onClick={() => setActive(value => !value)}>Toggle Activity</CButton>
        <CButton onClick={() => setMounted(value => !value)}>Unmount / Mount</CButton>
      </CSpace>
      <p>
        Copy notifications: {copies}. Copy repeatedly and wait 3 seconds, or hide and reveal after copying.
      </p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <CTypography.Text
            copyable
            ellipsis={{ rows: 1, expandable: true }}
            onCopy={() => setCopies(value => value + 1)}
          >
            Typography measurement and copy feedback lifecycle example: repeated copies keep only the latest feedback, and hiding or unmounting cancels pending work.
          </CTypography.Text>
        </Activity>
      )}
    </div>
  );
}
