import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const documentSource = '<!doctype html><html lang="zh-CN"><head><base href="about:srcdoc"></head><body></body></html>';

export default function CompareHashNavigation() {
  const [frame, setFrame] = useState<Document | null>(null);
  const [changeHash, setChangeHash] = useState(false);
  const [fragment, setFragment] = useState("");
  useEffect(() => {
    const view = frame?.defaultView;
    if (!view) return;
    const update = () => setFragment(view.location.hash);
    view.addEventListener("hashchange", update);
    return () => view.removeEventListener("hashchange", update);
  }, [frame]);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace wrap align="center">
        <CCheckbox checked={changeHash} onValueChange={next => setChangeHash(next === true)}>
          更新下面页面的片段
        </CCheckbox>
        <output>页面片段 {fragment || "空"}</output>
      </CSpace>
      <iframe title="片段定位示例" srcDoc={documentSource}
        style={{ display: "block", width: "100%", height: 200 }}
        onLoad={event => setFrame(event.currentTarget.contentDocument)} />
      {frame?.body && createPortal(<>
        <CAnchor changeHash={changeHash} scrollContainer="#fragment-content" role="navigation" aria-label="嵌入页面的目录">
          <CAnchor.Link href="#parcel" title="包裹详情" />
          <CAnchor.Link href="#checklist" title="检查包装清单" />
        </CAnchor>
        <div id="fragment-content" style={{ height: 112, overflowY: "auto" }}>
          <section id="parcel" style={{ minHeight: 130 }}>包裹详情</section>
          <section id="checklist" style={{ minHeight: 130 }}>检查包装清单</section>
        </div>
      </>, frame.body)}
    </CSpace>
  );
}
