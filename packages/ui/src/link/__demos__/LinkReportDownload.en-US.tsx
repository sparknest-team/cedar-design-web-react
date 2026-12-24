import { useState, useEffect, useRef, type MouseEvent } from "react";

const href =
  "data:text/plain;charset=utf-8," + encodeURIComponent("Sample report ready.");

export default function LinkReportDownload() {
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function prepareDownload(event: MouseEvent) {
    if (ready) return;
    event.preventDefault();
    if (timer.current !== undefined) return;
    setLoading(true);
    timer.current = setTimeout(() => {
      setReady(true);
      setLoading(false);
      timer.current = undefined;
    }, 1000);
  }

  return (
    <>
      <CSpace size="sm">
        <CLink href={href} download="report.txt" loading>
          Loading
        </CLink>
        <CLink
          href={href}
          download="report.txt"
          loading={loading}
          onClick={prepareDownload}
        >
          {loading
            ? "Preparing"
            : ready
              ? "Download sample report"
              : "Prepare report download"}
        </CLink>
      </CSpace>
      <p>
        First click or press Enter to prepare the report, then activate the link
        again to download the text file. Loading is controlled by the
        application.
      </p>
    </>
  );
}
