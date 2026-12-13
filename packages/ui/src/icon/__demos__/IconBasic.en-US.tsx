import { IconCheckCircleFill } from "@cedar-design/icons-react";

export default function IconBasic() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 32 }}>
      <div>
        <p style={{ margin: "0 0 12px", fontSize: 14 }}>Resolver automatic on-demand import</p>
        <CIcon size={40} color="red">
          <CIconCheckCircleFill />
        </CIcon>
      </div>
      <div>
        <p style={{ margin: "0 0 12px", fontSize: 14 }}>Manual on-demand import</p>
        <CIcon size={40} color="red">
          <IconCheckCircleFill />
        </CIcon>
      </div>
    </div>
  );
}
