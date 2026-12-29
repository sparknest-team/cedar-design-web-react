import img01 from "./assets/alignment/01-maple-cell-in-card-solution.png";
import img02 from "./assets/alignment/02-maple-form-cell-mode-mismatch.png";
import img03 from "./assets/alignment/03-maple-standalone-containers.png";
import img04 from "./assets/alignment/04-maple-section-plain-asymmetry.png";
import img05 from "./assets/alignment/05-cedar-click-edit-vs-readpretty.png";
import img06 from "./assets/alignment/06-cedar-containers-and-nested-list.png";

const scenarios = [
  {
    id: "cedar-click-edit",
    src: img05,
    zhTitle: "场景对照 1：Cedar 原位点击编辑（click / dblclick）负边距胶囊",
    enTitle: "Scenario 1: Cedar Click-Edit Negative-Bleed Hover Capsule",
    zhCaption: "通过 margin-inline: -8px 与 padding: 0 8px 让悬停胶囊向外扩展，保证值文本与 readPretty 只读行锁定在 0px 基准线且激活零跳动。",
    enCaption: "Expands the hover capsule outward via margin-inline: -8px and padding: 0 8px so text stays locked to the 0px readPretty keyline.",
  },
  {
    id: "cedar-containers",
    src: img06,
    zhTitle: "场景对照 2：Cedar 独立容器对齐与 Card 开启 flush 内嵌无边框 List",
    enTitle: "Scenario 2: Cedar Standalone Containers & Card flush with Borderless List",
    zhCaption: "桌面端 Collapse、List(md)、Card 统一 16px 基准线，且开启 <Card flush> 后无边框 List 通栏贴边对齐 16px。",
    enCaption: "Unifies desktop Collapse, List(md), and Card at 16px while <Card flush> lets borderless List rows span edge-to-edge.",
  },
  {
    id: "nested-bleed",
    src: img01,
    zhTitle: "场景对照 3：Card 开启 flush 内嵌整行组件的满宽交互热区",
    enTitle: "Scenario 3: Explicit Card flush & Full-Width Row Feedback",
    zhCaption: "对比未开 flush 双重缩进（32px）、仅设 padding: 0（交互底色与水波纹被父级截断）与开启 <Card flush>（满宽反馈 + 16px 文字基准线 + 零跨组件耦合）。",
    enCaption: "Compares double indent without flush (32px), naive padding: 0 (clipped hit feedback), and explicit <Card flush> (full-width feedback + 16px text keyline + zero coupling).",
  },
  {
    id: "section-plain",
    src: img04,
    zhTitle: "场景对照 4：Section(plain) 无边框分组左右对称 0px",
    enTitle: "Scenario 4: Symmetric 0px Inline Edges on Section(plain)",
    zhCaption: "移除 plain 变体历史右侧 12px 内缩，使标题右侧操作区与下方表单项右侧控件完全平齐。",
    enCaption: "Removes the legacy 12px trailing inset on plain sections so header actions align flush with form controls below.",
  },
  {
    id: "form-cell-mode",
    src: img02,
    zhTitle: "场景对照 5：跨端表单 Cell 模式与弹窗触发区零内缩",
    enTitle: "Scenario 5: Cross-Platform Form Cell Mode & Zero-Inset Popup Triggers",
    zhCaption: "Form 作为纯流式布局层配合外层 16px 容器与整行组件对齐，弹窗触发区水平 padding 归零。",
    enCaption: "Form acts as a pure flow wrapper aligned at 16px, while popup triggers use 0px inline padding.",
  },
  {
    id: "standalone-containers",
    src: img03,
    zhTitle: "场景对照 6：移动端独立表面容器统一 16px 基准线",
    enTitle: "Scenario 6: Mobile Standalone Surface Containers Unified at 16px",
    zhCaption: "跨端共享五档内边距刻度（xs 8px / sm 12px / md 16px / lg 20px / xl 24px）。",
    enCaption: "Shared cross-platform five-step inset scale (xs 8px / sm 12px / md 16px / lg 20px / xl 24px).",
  },
] as const;

export function AlignmentVisuals({ english }: { english: boolean }) {
  return (
    <>
      <h2 id="alignment-visual-scenarios" className="ds-md-heading ds-md-h2">
        {english ? "Visual Scenario Comparisons (Before vs. After)" : "设计场景视觉对照（修复前 vs 统一对齐后）"}
      </h2>
      <section className="example-card" aria-labelledby="alignment-visual-scenarios">
        <div style={{ display: "grid", gap: 24 }}>
          {scenarios.map((item) => (
            <figure key={item.id} style={{ margin: 0 }}>
              <h3 className="ds-md-heading ds-md-h3" style={{ marginTop: 0 }}>
                {english ? item.enTitle : item.zhTitle}
              </h3>
              <img
                src={item.src}
                alt={english ? item.enTitle : item.zhTitle}
                loading="lazy"
                style={{
                  width: "100%",
                  display: "block",
                  borderRadius: 8,
                  border: "1px solid var(--site-line, #e5e6eb)",
                }}
              />
              <figcaption style={{ marginTop: 8, fontSize: 13.5, color: "var(--site-muted, #4e5969)" }}>
                {english ? item.enCaption : item.zhCaption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
