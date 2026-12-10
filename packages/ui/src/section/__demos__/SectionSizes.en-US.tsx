import { useEffect, useRef, useState } from "react";
import type { SectionHeadingLevel, SectionMarkerPlacement, SectionSize, SectionStatus, SectionVariant } from "@cedar-design/ui-react/section";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const levels = [1, 2, 3, 4, 5, 6] as const;
const variants = ["plain", "heading-line", "tonal", "outline"] as const;
const statuses = ["default", "info", "success", "warning", "danger"] as const;

export default function SectionSizes() {
  const section = useRef<HTMLElement>(null);
  const heading = useRef<HTMLSpanElement>(null);
  const description = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<SectionSize>("md");
  const [level, setLevel] = useState<SectionHeadingLevel>(4);
  const [variant, setVariant] = useState<SectionVariant>("outline");
  const [status, setStatus] = useState<SectionStatus>("default");
  const [preferredPlacement, setPlacement] = useState<SectionMarkerPlacement>("title");
  const [showTitle, setShowTitle] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  const [showMarker, setShowMarker] = useState(true);
  const [showContent, setShowContent] = useState(true);
  const [note, setNote] = useState("Administrators can invite members.");
  const [metrics, setMetrics] = useState({heading: "", description: ""});

  useEffect(() => {
    const root = section.current?.getBoundingClientRect();
    const title = heading.current?.closest("h" + level);
    const detail = description.current;
    const titleBounds = title?.getBoundingClientRect();
    const detailBounds = detail?.getBoundingClientRect();
    setMetrics({
      heading: title && titleBounds && root ? getComputedStyle(title).fontSize + " / " + Math.round(titleBounds.top - root.top) + "px" : "",
      description: detail && detailBounds && root ? getComputedStyle(detail).fontSize + " / " + Math.round(detailBounds.top - (titleBounds?.bottom ?? root.top)) + "px" : "",
    });
  }, [size, level, variant, status, showTitle, showDescription, showMarker, preferredPlacement]);

  return (
    <div>
      <div style={{display: "flex", flexWrap: "wrap", gap: 12, marginBlockEnd: 12}}>
        <label>Section size <select value={size} onChange={event => setSize(event.target.value as SectionSize)}>
          {sizes.map(value => <option key={value}>{value}</option>)}
        </select></label>
        <label>Heading level <select value={level} onChange={event => setLevel(Number(event.target.value) as SectionHeadingLevel)}>
          {levels.map(value => <option key={value} value={value}>h{value}</option>)}
        </select></label>
        <label>Section variant <select value={variant} onChange={event => setVariant(event.target.value as SectionVariant)}>
          {variants.map(value => <option key={value}>{value}</option>)}
        </select></label>
        <label>Section status <select value={status} onChange={event => setStatus(event.target.value as SectionStatus)}>
          {statuses.map(value => <option key={value}>{value}</option>)}
        </select></label>
        <label>Marker placement <select value={showTitle ? preferredPlacement : "section"} disabled={!showMarker || !showTitle}
          onChange={event => setPlacement(event.target.value as SectionMarkerPlacement)}>
          <option value="title">Beside the title</option>
          <option value="section">Along the section</option>
        </select></label>
      </div>
      <div style={{display: "flex", flexWrap: "wrap", gap: 12, marginBlockEnd: 12}}>
        <label><input type="checkbox" checked={showTitle} onChange={event => setShowTitle(event.target.checked)} />Show title</label>
        <label><input type="checkbox" checked={showDescription} onChange={event => setShowDescription(event.target.checked)} />Show description</label>
        <label><input type="checkbox" checked={showMarker} onChange={event => setShowMarker(event.target.checked)} />Show marker</label>
        <label><input type="checkbox" checked={showContent} onChange={event => setShowContent(event.target.checked)} />Show body</label>
      </div>
      <label>Body text <input value={note} onChange={event => setNote(event.target.value)} /></label>
      <output aria-live="polite" style={{display: "block", marginBlock: 12}}>
        Size {size} · h{level}
        {metrics.heading && <><br />Title size / gap {metrics.heading}</>}
        {metrics.description && <><br />Description size / gap {metrics.description}</>}
      </output>
      <CSection ref={section} size={size} headingLevel={level} variant={variant} status={status}
        showMarker={showMarker} markerPlacement={showTitle ? preferredPlacement : "section"}
        title={showTitle && <span ref={heading}>Member permissions</span>}
        description={showDescription && <span ref={description}>Changes apply to every member of the project.</span>}>
        {showContent ? note : null}
      </CSection>
    </div>
  );
}
