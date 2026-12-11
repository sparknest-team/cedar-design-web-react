import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function CardLongTitle() {
  const title = "项目概览与跨团队交付计划、排期及重要说明";
  const description = "交付说明包含关键节点、跨团队依赖和本周待处理事项。";
  const ellipsis = { display: "block", maxWidth: 220, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const };
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CCard headingLevel={3} style={{ maxWidth: 295 }}
        title={<CTooltip content={title}><span tabIndex={0} style={ellipsis}>{title}</span></CTooltip>}
        description={<CTooltip content={description}><span tabIndex={0} style={ellipsis}>{description}</span></CTooltip>}>
        聚焦标题或描述，查看完整内容。
      </CCard>
    </CConfigProvider>
  );
}
