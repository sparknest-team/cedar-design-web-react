import { Activity, useState } from "react";

export default function AnchorLifecycle() {
  const [active, setActive] = useState(true);
  const [mounted, setMounted] = useState(true);
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const [changes, setChanges] = useState(0);

  return (
    <div>
      <CSpace size="sm" wrap>
        <CButton htmlType="button" onClick={() => setActive((prev) => !prev)}>
          Toggle Activity
        </CButton>
        <CButton htmlType="button" onClick={() => setMounted((prev) => !prev)}>
          Unmount / Mount
        </CButton>
      </CSpace>
      <p>
        Switch links, then deactivate or unmount immediately. Activate and click again to verify that old scrolling does
        not resume. change notifications: {changes}
      </p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <CAnchor
            scrollContainer={container ?? undefined}
            changeHash={false}
            onChange={() => setChanges((prev) => prev + 1)}
          >
            <CAnchorLink href="#anchor-lifecycle-first" title="First section" />
            <CAnchorLink href="#anchor-lifecycle-second" title="Second section" />
          </CAnchor>
        </Activity>
      )}
      <div ref={setContainer} style={{ height: 180, overflow: "auto" }}>
        <section id="anchor-lifecycle-first" style={{ minHeight: 240 }}>
          First section content
        </section>
        <section id="anchor-lifecycle-second" style={{ minHeight: 240 }}>
          Second section content
        </section>
      </div>
    </div>
  );
}
