import type { MenuOptionData } from "@cedar-design/ui-react/menu";

const options: MenuOptionData[] = [
  { label: "编辑", value: "edit" },
  { label: "复制", value: "copy" },
  { type: "divider" },
  { label: "删除", value: "delete" },
];

export default function MenuDemo() {
  return (
    <CMenu options={options}>
      <CButton variant="tonal" elevation={false} aria-label="更多操作" icon={<CIconMore />} />
    </CMenu>
  );
}
