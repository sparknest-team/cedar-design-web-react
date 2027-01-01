import type { CedarLang } from "../types";

export const peopleSelectDefault: Required<Pick<CedarLang, "peopleSelect">> = {
  peopleSelect: {
    call: "拨打电话",
    chat: "聊天",
  },
};
