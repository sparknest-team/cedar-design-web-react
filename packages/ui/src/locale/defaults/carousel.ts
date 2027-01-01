import type { CedarLang } from "../types";

export const carouselDefault: Pick<CedarLang, "carousel"> = {
  carousel: {
    label: "轮播",
    previous: "上一页",
    next: "下一页",
    slide: "第 {index} 页，共 {total} 页",
    goto: "切换到第 {index} 页",
  },
};
