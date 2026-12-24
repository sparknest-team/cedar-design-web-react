import type { MenuOptionData } from "@cedar-design/ui-react/menu";

const options: MenuOptionData[] = [
  { label: "Edit", value: "edit" },
  { label: "Copy", value: "copy" },
  { type: "divider" },
  { label: "Remove", value: "delete" },
];

export default function MenuDemo() {
  return (
    <CMenu options={options}>
      <CButton variant="tonal" elevation={false} aria-label="More actions" icon={<CIconMore />} />
    </CMenu>
  );
}
