import type { MenuPlacement } from "@cedar-design/ui-react/menu";

const placements: Array<{ placement: MenuPlacement; label: string }> = [
  { placement: "bottom-start", label: "Bottom Left" },
  { placement: "bottom", label: "Bottom" },
  { placement: "bottom-end", label: "Bottom Right" },
  { placement: "top-start", label: "Top Left" },
  { placement: "top", label: "Top" },
  { placement: "top-end", label: "Top Right" },
];

export default function PlaceFileMenu() {
  return (
    <CSpace wrap>
      {placements.map(({ placement, label }) => (
        <CMenu
          key={placement}
          placement={placement}
          content={
            <>
              <CMenuOption>Option 1</CMenuOption>
              <CMenuOption>Option 2</CMenuOption>
              <CMenuOption>Option 3</CMenuOption>
            </>
          }
        >
          <CButton>{label}</CButton>
        </CMenu>
      ))}
    </CSpace>
  );
}
