import { useCallback, useEffect, useRef, useState } from "react";
import type { CardProps, CardSize } from "@cedar-design/ui-react/card";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const levels = [1, 2, 3, 4, 5, 6] as const;

function formatMetrics(element: Element, gap: string) {
  const fontSize = getComputedStyle(element).fontSize;
  return `font size ${fontSize} · gap above ${gap}`;
}

export default function CardSizeAndHeadings() {
  const [size, setSize] = useState<CardSize>("md");
  const [level, setLevel] = useState<NonNullable<CardProps["headingLevel"]> | "default">("default");
  const [showDescription, setShowDescription] = useState(true);
  const [showContent, setShowContent] = useState(true);
  const previewRef = useRef<HTMLDivElement>(null);
  const [titleMetrics, setTitleMetrics] = useState("");
  const [descriptionMetrics, setDescriptionMetrics] = useState("");

  const measureText = useCallback(() => {
    const container = previewRef.current?.querySelector<HTMLElement>(".c-card__container");
    const title = container?.querySelector(".c-card__title-text");
    const description = container?.querySelector(".c-card__description");
    if (!container || !title?.parentElement) return;
    setTitleMetrics(formatMetrics(title, getComputedStyle(title.parentElement).marginTop));
    setDescriptionMetrics(description ? formatMetrics(description, getComputedStyle(description).marginTop) : "");
  }, []);

  useEffect(() => {
    measureText();
  }, [measureText, size, level, showDescription, showContent]);

  return (
    <CSpace direction="column" align="stretch">
      <span>Card size</span>
      <CRadioGroup
        value={size}
        aria-label="Card size"
        onChange={next => {
          if (next === "xs" || next === "sm" || next === "md" || next === "lg" || next === "xl") setSize(next);
        }}
      >
        {sizes.map(value => (
          <CRadio key={value} value={value}>
            {value}
          </CRadio>
        ))}
      </CRadioGroup>
      <span>Heading level</span>
      <CRadioGroup
        value={level}
        aria-label="Heading level"
        onChange={next => {
          if (next === "default") setLevel("default");
          else if (typeof next === "number" && next >= 1 && next <= 6) setLevel(next as NonNullable<CardProps["headingLevel"]>);
        }}
      >
        <CRadio value="default">Default</CRadio>
        {levels.map(value => (
          <CRadio key={value} value={value}>
            h{value}
          </CRadio>
        ))}
      </CRadioGroup>
      <CCheckbox checked={showDescription} onChange={v => setShowDescription(v === true)}>
        Show description
      </CCheckbox>
      <CCheckbox checked={showContent} onChange={v => setShowContent(v === true)}>
        Show content
      </CCheckbox>
      <output>
        Size {size} · Heading {level === "default" ? "Default" : `h${level}`}
        <br />
        Title · {titleMetrics}
        {showDescription && (
          <>
            <br />
            Description · {descriptionMetrics}
          </>
        )}
      </output>
      <div ref={previewRef} onTransitionEnd={measureText}>
        <CCard
          size={size}
          headingLevel={level === "default" ? undefined : level}
          title="Project overview"
          description={showDescription ? "Project settings apply to the entire team." : undefined}
        >
          {showContent && <span>Administrators can invite members.</span>}
        </CCard>
      </div>
    </CSpace>
  );
}
