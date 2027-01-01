import type { CedarLang } from "../types";

export const infiniteScrollDefault: Pick<CedarLang, "infiniteScroll"> = {
  infiniteScroll: {
    loading: "加载中",
    error: "加载失败，点击重试",
    finished: "没有更多了",
  },
};
