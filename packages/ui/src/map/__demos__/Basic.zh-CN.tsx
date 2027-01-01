import { useState } from "react";
import type { MapValue } from "@cedar-design/ui-react";

const INITIAL_LOCATION: MapValue = {
  longitude: 116.397428,
  latitude: 39.90923,
  address: "北京示例位置",
  name: "天安门广场",
  province: "北京市",
  city: "北京市",
};

export default function BasicDemo() {
  const [location, setLocation] = useState<MapValue | null>(INITIAL_LOCATION);

  return (
    <CSpace direction="column">
      <p>
        未配置地图 SDK 密钥时展示本地选点模式，不请求定位权限或外部网络。点击按钮切换受控位置模型。
      </p>
      <CSpace wrap>
        <CButton
          onClick={() =>
            setLocation({
              longitude: 121.473701,
              latitude: 31.230416,
              address: "上海示例位置",
              name: "人民广场",
              province: "上海市",
              city: "上海市",
            })
          }
        >
          使用上海示例位置
        </CButton>
        <CButton onClick={() => setLocation({ ...INITIAL_LOCATION })}>重置位置</CButton>
      </CSpace>
      <p role="status">
        当前位置：{location?.address}（{location?.longitude}, {location?.latitude}）
      </p>
      <CMap value={location} onChange={setLocation} showName style={{ height: 300 }} />
    </CSpace>
  );
}
