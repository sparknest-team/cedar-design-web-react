import { useCallback, useEffect, useRef, useState } from "react";
import type { CardProps, CardSize } from "@cedar-design/ui-react/card";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
const levels = [1, 2, 3, 4, 5, 6] as const;

function formatMetrics(element: Element, gap: string) {
  const fontSize = getComputedStyle(element).fontSize;
  return `字号 ${fontSize} · 上方间距 ${gap}`;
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
      <span>卡片尺寸</span>
      <CRadioGroup
        value={size}
        aria-label="卡片尺寸"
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
      <span>标题层级</span>
      <CRadioGroup
        value={level}
        aria-label="标题层级"
        onChange={next => {
          if (next === "default") setLevel("default");
          else if (typeof next === "number" && next >= 1 && next <= 6) setLevel(next as NonNullable<CardProps["headingLevel"]>);
        }}
      >
        <CRadio value="default">默认</CRadio>
        {levels.map(value => (
          <CRadio key={value} value={value}>
            h{value}
          </CRadio>
        ))}
      </CRadioGroup>
      <CCheckbox checked={showDescription} onChange={v => setShowDescription(v === true)}>
        显示描述
      </CCheckbox>
      <CCheckbox checked={showContent} onChange={v => setShowContent(v === true)}>
        显示正文
      </CCheckbox>
      <output>
        尺寸 {size} · 标题层级 {level === "default" ? "默认" : `h${level}`}
        <br />
        标题 · {titleMetrics}
        {showDescription && (
          <>
            <br />
            说明 · {descriptionMetrics}
          </>
        )}
      </output>
      <div ref={previewRef} onTransitionEnd={measureText}>
        <CCard
          size={size}
          headingLevel={level === "default" ? undefined : level}
          title="项目概览"
          description={showDescription ? "项目设置适用于整个团队。" : undefined}
        >
          {showContent && <span>管理员可以邀请成员。</span>}
        </CCard>
      </div>
    </CSpace>
  );
}
