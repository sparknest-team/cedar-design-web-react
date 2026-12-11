import { triggerProps } from "../trigger/props";
import { poiFields } from "./model";

export const mapProps = {
  sdk: Object,
  geocoderUrl: String,
  geocoderHandler: Function,
  isInternational: Boolean,
  driver: Object,
  fetch: Object,
  popupContainer: triggerProps.popupContainer,
  showName: { type: Boolean, default: false },
  showLocateMeButton: { type: Boolean, default: false },
  showEditAddressButton: { type: Boolean, default: false },
  showMapTips: { type: Boolean, default: true },
  value: { type: Object, required: true },
  mapType: { type: String, default: "qqmaps" },
  defaultValue: { type: Object },
  enableGisSearch: { type: Boolean, default: false },
  basePath: { type: String, default: "/pe/powerpro" },
  valueKeyScope: { type: Array, default: () => [...poiFields] },
  valueKeyAlias: { type: Object, default: () => Object.fromEntries(poiFields.map(field => [field, field])) },
} as const;

export const mapSelectProps = {
  ...mapProps,
  disabled: { type: Boolean, default: false },
  clearable: { type: Boolean, default: false },
  mapStyle: { type: Object, default: () => ({ height: "300px" }) },
} as const;
