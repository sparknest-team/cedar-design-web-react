import type { CSSProperties } from "react";

const title = "项目进度总览：本季度各团队的交付计划与关键里程碑";
const description = "查看各团队的交付时间、任务依赖，以及下个阶段需要关注的里程碑。";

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
      将指针移到标题或说明上，或用 Tab 键聚焦，即可查看全文。
    </CCard>
  );
}
