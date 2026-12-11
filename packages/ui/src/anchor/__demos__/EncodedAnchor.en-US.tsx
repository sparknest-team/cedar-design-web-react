import { useId } from "react";

export default function EncodedAnchor() {
  const container = "anchor-" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const overview = container + "-overview";
  const target = container + "-café";

  return (
    <div>
      <CAnchor role="navigation" aria-label="Delivery contents" scrollContainer={"#" + container}
        boundary={12} changeHash={false}>
        <CAnchorLink href={"#" + overview} title="Overview" />
        <CAnchorLink href={"#" + encodeURIComponent(target)} title="Café pickup" />
      </CAnchor>
      <div id={container} style={{ height: 140, overflowY: "auto" }}>
        <section id={overview} style={{ minHeight: 190 }}><h3 style={{ margin: 0 }}>Overview</h3></section>
        <section id={target} style={{ minHeight: 190 }}><h3 style={{ margin: 0 }}>Café pickup</h3></section>
      </div>
    </div>
  );
}
