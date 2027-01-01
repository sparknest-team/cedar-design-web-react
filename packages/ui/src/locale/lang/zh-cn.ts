import { breadcrumbDefault } from "../defaults/breadcrumb";
import { calendarDefault } from "../defaults/calendar";
import { carouselDefault } from "../defaults/carousel";
import { colorPickerDefault } from "../defaults/color-picker";
import { commonDefault } from "../defaults/common";
import { datePickerDefault } from "../defaults/date-picker";
import { dialogDefault } from "../defaults/dialog";
import { drawerDefault } from "../defaults/drawer";
import { emptyDefault } from "../defaults/empty";
import { fieldPresentationDefault } from "../defaults/field-presentation";
import { filterFormDefault } from "../defaults/filter-form";
import { formDefault } from "../defaults/form";
import { imageDefault } from "../defaults/image";
import { infiniteScrollDefault } from "../defaults/infinite-scroll";
import { layoutDefault } from "../defaults/layout";
import { loadingDefault } from "../defaults/loading";
import { mapDefault } from "../defaults/map";
import { navMenuDefault } from "../defaults/nav-menu";
import { paginationDefault } from "../defaults/pagination";
import { peopleSelectDefault } from "../defaults/people-select";
import { popconfirmDefault } from "../defaults/popconfirm";
import { resizeBoxDefault } from "../defaults/resize-box";
import { schedulerDefaultLocale } from "../defaults/scheduler";
import { searchDefault } from "../defaults/search";
import { splitDefault } from "../defaults/split";
import { splitButtonDefault } from "../defaults/split-button";
import { tableDefault } from "../defaults/table";
import { tabsDefault } from "../defaults/tabs";
import { transferDefault } from "../defaults/transfer";
import { typographyDefault } from "../defaults/typography";
import { uploadDefault } from "../defaults/upload";
import type { CedarLang } from "../types";

const lang: CedarLang = {
  locale: "zh-CN",
  ...tabsDefault,
  ...breadcrumbDefault,
  ...navMenuDefault,
  ...splitButtonDefault,
  ...peopleSelectDefault,
  ...fieldPresentationDefault,
  ...schedulerDefaultLocale,
  ...searchDefault,
  ...resizeBoxDefault,
  ...loadingDefault,
  ...splitDefault,
  ...layoutDefault,
  ...commonDefault,
  ...mapDefault,
  ...filterFormDefault,
  ...emptyDefault,
  ...infiniteScrollDefault,
  ...drawerDefault,
  ...popconfirmDefault,
  ...dialogDefault,
  ...paginationDefault,
  ...tableDefault,
  ...carouselDefault,
  ...uploadDefault,
  ...calendarDefault,
  ...datePickerDefault,
  ...imageDefault,
  ...typographyDefault,
  ...formDefault,
  ...transferDefault,
  ...colorPickerDefault,
};

export { lang as cedarZhCN };
export default lang;
