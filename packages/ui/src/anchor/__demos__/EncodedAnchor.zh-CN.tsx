import { useId } from "react";

export default function EncodedAnchor() {
  const container = "anchor-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const overview = container + "-overview";
  const target = container + "-配送";

  return (
    <div>
      <CAnchor role="navigation" aria-label="配送目录" scrollContainer={"#" + container}
        boundary={12} changeHash={false}>
        <CAnchorLink href={"#" + overview} title="概览" />
        <CAnchorLink href={"#" + encodeURIComponent(target)} title="配送说明" />
      </CAnchor>
      <div id={container} style={{ height: 140, overflowY: "auto" }}>
        <section id={overview} style={{ minHeight: 190 }}><h3 style={{ margin: 0 }}>概览</h3></section>
        <section id={target} style={{ minHeight: 190 }}><h3 style={{ margin: 0 }}>配送说明</h3></section>
      </div>
    </div>
  );
}
