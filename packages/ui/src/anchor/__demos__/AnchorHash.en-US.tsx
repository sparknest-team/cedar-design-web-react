import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const documentSource = '<!doctype html><html lang="en-US"><head><base href="about:srcdoc"></head><body></body></html>';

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
          Update the embedded page fragment
        </CCheckbox>
        <output>Page fragment {fragment || "empty"}</output>
      </CSpace>
      <iframe title="Fragment navigation example" srcDoc={documentSource}
        style={{ display: "block", width: "100%", height: 200 }}
        onLoad={event => setFrame(event.currentTarget.contentDocument)} />
      {frame?.body && createPortal(<>
        <CAnchor changeHash={changeHash} scrollContainer="#fragment-content" role="navigation" aria-label="Embedded page contents">
          <CAnchor.Link href="#parcel" title="Parcel details" />
          <CAnchor.Link href="#checklist" title="Check packing list" />
        </CAnchor>
        <div id="fragment-content" style={{ height: 112, overflowY: "auto" }}>
          <section id="parcel" style={{ minHeight: 130 }}>Parcel details</section>
          <section id="checklist" style={{ minHeight: 130 }}>Check packing list</section>
        </div>
      </>, frame.body)}
    </CSpace>
  );
}
