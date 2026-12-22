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
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Section size"
          options={[...sizes]}
          value={size}
          onValueChange={next => {
            const found = sizes.find(item => item === next);
            if (found) setSize(found);
          }}
        />
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Heading level"
          options={levels.map(value => ({ label: `h${value}`, value }))}
          value={level}
          onValueChange={next => {
            const found = levels.find(item => item === next);
            if (found) setLevel(found);
          }}
        />
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Section variant"
          options={[...variants]}
          value={variant}
          onValueChange={next => {
            const found = variants.find(item => item === next);
            if (found) setVariant(found);
          }}
        />
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Section status"
          options={[...statuses]}
          value={status}
          onValueChange={next => {
            const found = statuses.find(item => item === next);
            if (found) setStatus(found);
          }}
        />
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Marker placement"
          disabled={!showMarker || !showTitle}
          value={showTitle ? preferredPlacement : "section"}
          options={[
            { label: "Beside the title", value: "title" },
            { label: "Along the section", value: "section" },
          ]}
          onValueChange={next => setPlacement(next === "section" ? "section" : "title")}
        />
      </div>
      <div style={{display: "flex", flexWrap: "wrap", gap: 12, marginBlockEnd: 12}}>
        <CCheckbox checked={showTitle} onValueChange={checked => setShowTitle(checked === true)}>Show title</CCheckbox>
        <CCheckbox checked={showDescription} onValueChange={checked => setShowDescription(checked === true)}>Show description</CCheckbox>
        <CCheckbox checked={showMarker} onValueChange={checked => setShowMarker(checked === true)}>Show marker</CCheckbox>
        <CCheckbox checked={showContent} onValueChange={checked => setShowContent(checked === true)}>Show body</CCheckbox>
      </div>
      <div style={{display: "grid", gap: 4, maxWidth: 360}}>
        <span>Body text</span>
        <CInput aria-label="Body text" value={note} onValueChange={next => setNote(next ?? "")} />
      </div>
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
