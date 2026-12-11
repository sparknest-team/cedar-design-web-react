import { componentSizes, type ComponentSize } from "../_utils/constant";

export const componentSizeProp = {
  type: String,
  validator: (value: unknown) => componentSizes.includes(value as ComponentSize),
} as const;
