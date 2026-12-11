import { componentSizes, type ComponentSize } from "../_utils/constant";

export const configProviderProps = {
  prefixCls: { type: String, default: undefined },
  locale: { type: Object },
  size: { type: String, validator: (size: ComponentSize) => componentSizes.includes(size) },
  global: { type: Boolean, default: false },
  updateAtScroll: { type: Boolean, default: undefined },
  scrollToClose: { type: Boolean, default: undefined },
  dir: { type: String },
  renderEmpty: Function,
  loading: Object,
} as const;
