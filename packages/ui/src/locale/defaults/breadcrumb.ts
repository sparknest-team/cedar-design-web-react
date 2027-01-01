import type { CedarLang } from "../types";

export const breadcrumbDefault: Required<Pick<CedarLang, "breadcrumb">> = {
  breadcrumb: {
    label: "面包屑导航",
    ellipsis: "省略的路径",
  },
};
