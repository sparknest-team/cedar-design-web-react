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
  return `字号 ${fontSize} · 上方间距 ${gap}`;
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
      <span>分区尺寸</span>
      <CRadioGroup
        aria-label="分区尺寸"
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
      <span>标题层级</span>
      <CRadioGroup
        aria-label="标题层级"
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
        aria-label="分组风格"
        value={variant}
        options={variants.map((value) => ({ value, label: value }))}
        onValueChange={(next) => {
          const found = variants.find((item) => item === next);
          if (found) setVariant(found);
        }}
      />
      <CRadioGroup
        aria-label="分区状态"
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
          显示标题
        </CCheckbox>
        <CCheckbox
          checked={showDescription}
          onValueChange={(checked) => setShowDescription(checked === true)}
        >
          显示描述
        </CCheckbox>
        <CCheckbox
          checked={showMarker}
          onValueChange={(checked) => setShowMarker(checked === true)}
        >
          显示色条
        </CCheckbox>
        <CCheckbox
          checked={showContent}
          onValueChange={(checked) => setShowContent(checked === true)}
        >
          显示正文
        </CCheckbox>
      </CSpace>
      <CRadioGroup
        disabled={!showMarker}
        value={markerPlacement}
        aria-label="色条位置"
        options={[
          { value: "title", label: "标题旁", disabled: !showTitle },
          { value: "section", label: "整个分区" },
        ]}
        onValueChange={(next) =>
          setPreferredPlacement(next === "section" ? "section" : "title")
        }
      />
      <output>
        尺寸 {size} · 标题层级 h{level}
        {showTitle && (
          <>
            <br />
            标题 · {titleMetrics}
          </>
        )}
        {showDescription && (
          <>
            <br />
            说明 · {descriptionMetrics}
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
          title={showTitle ? "成员权限" : undefined}
          description={showDescription ? "权限变更将应用到所有项目成员。" : undefined}
        >
          {showContent ? <span>管理员可以邀请成员。</span> : null}
        </CSection>
      </div>
    </CSpace>
  );
}
