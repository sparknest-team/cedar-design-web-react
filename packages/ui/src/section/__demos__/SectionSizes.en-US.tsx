import { useCallback, useEffect, useRef, useState } from "react";
import type {
  SectionHeadingLevel,
  SectionMarkerPlacement,
  SectionSize,
  SectionStatus,
  SectionVariant,
} from "@cedar-design/ui-react/section";

const variants = ["plain", "heading-line", "tonal", "outline"] as const;
const statuses = ["default", "info", "success", "warning", "danger"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const levels = [1, 2, 3, 4, 5, 6] as const;

function formatMetrics(element: Element, gap: string) {
  const fontSize = getComputedStyle(element).fontSize;
  return `font size ${fontSize} · gap above ${gap}`;
}

export default function SectionSizes() {
  const [variant, setVariant] = useState<SectionVariant>("outline");
  const [status, setStatus] = useState<SectionStatus>("default");
  const [showTitle, setShowTitle] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  const [showMarker, setShowMarker] = useState(true);
  const [preferredPlacement, setPreferredPlacement] =
    useState<SectionMarkerPlacement>("title");
  const [size, setSize] = useState<SectionSize>("md");
  const [level, setLevel] = useState<SectionHeadingLevel>(4);
  const [showContent, setShowContent] = useState(true);
  const preview = useRef<HTMLDivElement>(null);
  const [titleMetrics, setTitleMetrics] = useState("");
  const [descriptionMetrics, setDescriptionMetrics] = useState("");

  const markerPlacement: SectionMarkerPlacement = showTitle
    ? preferredPlacement
    : "section";

  const measureText = useCallback(() => {
    const container =
      preview.current?.querySelector<HTMLElement>(".c-section__surface");
    if (!container) return;
    const title = container.querySelector(`h${level}`);
    const description = container.querySelector(".c-section__description");
    setTitleMetrics(
      title ? formatMetrics(title, getComputedStyle(container).paddingTop) : "",
    );
    setDescriptionMetrics(
      description
        ? formatMetrics(description, getComputedStyle(description).marginTop)
        : "",
    );
  }, [level]);

  useEffect(() => {
    measureText();
    const view = preview.current?.ownerDocument.defaultView;
    const frame = view?.requestAnimationFrame?.(measureText);
    return () => {
      if (frame !== undefined) view?.cancelAnimationFrame?.(frame);
    };
  }, [
    measureText,
    size,
    showTitle,
    showDescription,
    variant,
    status,
    showMarker,
    markerPlacement,
    showContent,
  ]);

  return (
    <CSpace direction="column" align="stretch">
      <span>Section size</span>
      <CRadioGroup
        aria-label="Section size"
        value={size}
        onValueChange={(next) => {
          const found = sizes.find((item) => item === next);
          if (found) setSize(found);
        }}
      >
        {sizes.map((value) => (
          <CRadio key={value} value={value}>
            {value}
          </CRadio>
        ))}
      </CRadioGroup>
      <span>Heading level</span>
      <CRadioGroup
        aria-label="Heading level"
        value={level}
        onValueChange={(next) => {
          const found = levels.find((item) => item === next);
          if (found) setLevel(found);
        }}
      >
        {levels.map((value) => (
          <CRadio key={value} value={value}>
            h{value}
          </CRadio>
        ))}
      </CRadioGroup>
      <CRadioGroup
        aria-label="Section style"
        value={variant}
        options={variants.map((value) => ({ value, label: value }))}
        onValueChange={(next) => {
          const found = variants.find((item) => item === next);
          if (found) setVariant(found);
        }}
      />
      <CRadioGroup
        aria-label="Section status"
        value={status}
        options={statuses.map((value) => ({ value, label: value }))}
        onValueChange={(next) => {
          const found = statuses.find((item) => item === next);
          if (found) setStatus(found);
        }}
      />
      <CSpace wrap>
        <CCheckbox
          checked={showTitle}
          onValueChange={(checked) => setShowTitle(checked === true)}
        >
          Show heading
        </CCheckbox>
        <CCheckbox
          checked={showDescription}
          onValueChange={(checked) => setShowDescription(checked === true)}
        >
          Show description
        </CCheckbox>
        <CCheckbox
          checked={showMarker}
          onValueChange={(checked) => setShowMarker(checked === true)}
        >
          Show marker
        </CCheckbox>
        <CCheckbox
          checked={showContent}
          onValueChange={(checked) => setShowContent(checked === true)}
        >
          Show content
        </CCheckbox>
      </CSpace>
      <CRadioGroup
        disabled={!showMarker}
        value={markerPlacement}
        aria-label="Marker placement"
        options={[
          { value: "title", label: "Heading", disabled: !showTitle },
          { value: "section", label: "Entire section" },
        ]}
        onValueChange={(next) =>
          setPreferredPlacement(next === "section" ? "section" : "title")
        }
      />
      <output>
        Size {size} · Heading h{level}
        {showTitle && (
          <>
            <br />
            Title · {titleMetrics}
          </>
        )}
        {showDescription && (
          <>
            <br />
            Description · {descriptionMetrics}
          </>
        )}
      </output>
      <div ref={preview} onTransitionEnd={measureText}>
        <CSection
          size={size}
          headingLevel={level}
          markerPlacement={markerPlacement}
          variant={variant}
          status={status}
          showMarker={showMarker}
          title={showTitle ? "Member permissions" : undefined}
          description={
            showDescription
              ? "Permission changes apply to all project members."
              : undefined
          }
        >
          {showContent ? <span>Administrators can invite members.</span> : null}
        </CSection>
      </div>
    </CSpace>
  );
}
