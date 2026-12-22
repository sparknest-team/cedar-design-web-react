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
  const [note, setNote] = useState("管理员可以邀请成员。");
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
          aria-label="分区尺寸"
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
          aria-label="标题层级"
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
          aria-label="分区风格"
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
          aria-label="分区状态"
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
          aria-label="色条位置"
          disabled={!showMarker || !showTitle}
          value={showTitle ? preferredPlacement : "section"}
          options={[
            { label: "标题旁", value: "title" },
            { label: "整个分区", value: "section" },
          ]}
          onValueChange={next => setPlacement(next === "section" ? "section" : "title")}
        />
      </div>
      <div style={{display: "flex", flexWrap: "wrap", gap: 12, marginBlockEnd: 12}}>
        <CCheckbox checked={showTitle} onValueChange={checked => setShowTitle(checked === true)}>显示标题</CCheckbox>
        <CCheckbox checked={showDescription} onValueChange={checked => setShowDescription(checked === true)}>显示说明</CCheckbox>
        <CCheckbox checked={showMarker} onValueChange={checked => setShowMarker(checked === true)}>显示色条</CCheckbox>
        <CCheckbox checked={showContent} onValueChange={checked => setShowContent(checked === true)}>显示正文</CCheckbox>
      </div>
      <div style={{display: "grid", gap: 4, maxWidth: 360}}>
        <span>正文文字</span>
        <CInput aria-label="正文文字" value={note} onValueChange={next => setNote(next ?? "")} />
      </div>
      <output aria-live="polite" style={{display: "block", marginBlock: 12}}>
        尺寸 {size} · h{level}
        {metrics.heading && <><br />标题字号／间距 {metrics.heading}</>}
        {metrics.description && <><br />说明字号／间距 {metrics.description}</>}
      </output>
      <CSection ref={section} size={size} headingLevel={level} variant={variant} status={status}
        showMarker={showMarker} markerPlacement={showTitle ? preferredPlacement : "section"}
        title={showTitle && <span ref={heading}>成员权限</span>}
        description={showDescription && <span ref={description}>权限变更将应用到所有项目成员。</span>}>
        {showContent ? note : null}
      </CSection>
    </div>
  );
}
