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
          切换 Activity
        </CButton>
        <CButton htmlType="button" onClick={() => setMounted((prev) => !prev)}>
          卸载／挂载
        </CButton>
      </CSpace>
      <p>
        切换链接后立即停用或卸载；激活后再次点击，检查旧滚动不会恢复。change 通知：{changes}
      </p>
      {mounted && (
        <Activity mode={active ? "visible" : "hidden"}>
          <CAnchor
            scrollContainer={container ?? undefined}
            changeHash={false}
            onChange={() => setChanges((prev) => prev + 1)}
          >
            <CAnchorLink href="#anchor-lifecycle-first" title="第一段" />
            <CAnchorLink href="#anchor-lifecycle-second" title="第二段" />
          </CAnchor>
        </Activity>
      )}
      <div ref={setContainer} style={{ height: 180, overflow: "auto" }}>
        <section id="anchor-lifecycle-first" style={{ minHeight: 240 }}>
          第一段内容
        </section>
        <section id="anchor-lifecycle-second" style={{ minHeight: 240 }}>
          第二段内容
        </section>
      </div>
    </div>
  );
}
