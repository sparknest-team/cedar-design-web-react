import type { CSSProperties } from "react";

const title = "Project overview with a long title that does not fit on one line";
const description = "Review the delivery schedule, dependencies and upcoming milestones for each team.";

const longTextStyle: CSSProperties = {
  display: "block",
  width: "100%",
  minWidth: 0,
  overflow: "hidden",
  whiteSpace: "nowrap",
  textOverflow: "ellipsis",
};

export default function CardLongTitle() {
  return (
    <CCard
      style={{ width: "100%", maxWidth: 280 }}
      title={
        <CTooltip content={title}>
          <span tabIndex={0} style={longTextStyle}>
            {title}
          </span>
        </CTooltip>
      }
      description={
        <CTooltip content={description}>
          <span tabIndex={0} style={longTextStyle}>
            {description}
          </span>
        </CTooltip>
      }
    >
      Hover over or focus the title or description to read the full text.
    </CCard>
  );
}
