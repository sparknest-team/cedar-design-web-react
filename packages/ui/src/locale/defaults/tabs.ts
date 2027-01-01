import type { CedarLang } from "../types";

export const tabsDefault: Required<Pick<CedarLang, "tabs">> = {
  tabs: {
    close: "关闭",
    add: "新增标签",
    previous: "上一组标签",
    next: "下一组标签",
  },
};
