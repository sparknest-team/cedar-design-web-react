import { sourceImports } from "./package-boundary-check.mjs";
import { standaloneSource } from "../../packages/ui/docs/standalone-source.ts";
import { glob, readdir, readFile, access, mkdtemp, writeFile, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { tmpdir } from "node:os";
import { symlink, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import { API, ModuleKind } from "typescript/sync";
import { build } from "vite";
import uiBuild from "../../packages/ui/ui-build.config.mjs";
const componentAliases = [
  ["affix", "Affix"],
  ["alert", "Alert"],
  ["anchor", "Anchor AnchorLink"],
  ["auto-complete", "AutoComplete"],
  ["avatar", "Avatar AvatarGroup"],
  ["back-top", "BackTop"],
  ["badge", "Badge"],
  ["breadcrumb", "Breadcrumb BreadcrumbItem"],
  ["button", "Button ButtonGroup"],
  ["calendar", "Calendar"],
  ["card", "Card"],
  ["carousel", "Carousel CarouselItem"],
  ["cascader", "Cascader CascaderPanel"],
  ["checkbox", "Checkbox CheckboxGroup"],
  ["col", "Col"],
  ["collapse", "Collapse CollapseItem"],
  ["color", "Color"],
  ["color-picker", "ColorPicker"],
  ["config-provider", "ConfigProvider"],
  ["context", "Context"],
  ["count-to", "CountTo"],
  ["countdown", "Countdown"],
  ["date", "Date DatePicker"],
  ["date-range", "DateRange DateRangePicker"],
  ["descriptions", "Descriptions DescriptionsItem"],
  ["dialog", "Dialog"],
  ["divider", "Divider"],
  ["drawer", "Drawer"],
  ["ellipsis", "Ellipsis"],
  ["empty", "Empty"],
  ["field-decorator", "FieldDecorator"],
  ["filter-form", "FilterForm"],
  ["form", "Form FormItem"],
  ["grid", "Grid GridItem"],
  ["hover", "Hover HoverOverlay"],
  ["icon", "Icon"],
  ["image", "Image ImagePreviewAction ImagePreview ImagePreviewGroup"],
  ["infinite-scroll", "InfiniteScroll"],
  ["input", "Input InputGroup InputGroupLabel InputPassword"],
  ["input-number", "InputNumber"],
  ["input-tag", "InputTag"],
  ["layout", "Layout LayoutContent LayoutFooter LayoutHeader LayoutSider"],
  ["link", "Link"],
  ["list", "List ListItem"],
  ["loading", "Loading"],
  ["map", "Map MapSelect"],
  ["mention", "Mention"],
  ["menu", "Menu MenuOption"],
  ["message", "Message"],
  ["nav-menu", "NavMenu NavMenuItem"],
  ["notification", "Notification"],
  ["overflow-list", "OverflowList"],
  ["overlay", "Overlay"],
  ["page-header", "PageHeader"],
  ["pagination", "Pagination"],
  ["paper", "Paper"],
  ["people-select", "PeopleSelect"],
  ["popconfirm", "Popconfirm"],
  ["popover", "Popover"],
  ["progress", "Progress"],
  ["progress-group", "ProgressGroup"],
  ["radio", "Radio RadioGroup"],
  ["rate", "Rate"],
  ["resize-box", "ResizeBox"],
  ["result", "Result"],
  ["ripple", "Ripple"],
  ["row", "Row"],
  ["scheduler", "Scheduler"],
  ["scrollbar", "Scrollbar"],
  ["search", "Search"],
  ["section", "Section"],
  ["select", "Optgroup Option Select"],
  ["skeleton", "Skeleton SkeletonLine SkeletonShape"],
  ["slider", "Slider"],
  ["space", "Space"],
  ["split", "Split"],
  ["split-button", "SplitButton"],
  ["statistic", "Statistic"],
  ["steps", "Step Steps"],
  ["switch", "Switch"],
  ["table", "TableColumn Table Tbody Td Th Thead Tr"],
  ["table-column-manager", "TableColumnManager"],
  ["tabs", "TabItem TabNav TabPane Tabs TabsItems TabsNavs"],
  ["tag", "Tag"],
  ["textarea", "Textarea"],
  ["theme-provider", "ThemeProvider"],
  ["time", "Time TimePicker"],
  ["time-range", "TimeRange TimeRangePicker"],
  ["timeline", "Timeline TimelineItem"],
  ["tooltip", "Tooltip"],
  ["transfer", "Transfer"],
  ["tree", "Tree"],
  ["tree-select", "TreeSelect"],
  ["trigger", "Trigger"],
  ["typography", "Typography TypographyParagraph TypographyText TypographyTitle"],
  ["upload", "Upload"],
  ["verification-code", "VerificationCode"],
  ["watermark", "Watermark"],
];
const folder = path.resolve("packages/ui");
const pkg = JSON.parse(
  await readFile(path.join(folder, "package.json"), "utf8"),
);
const dualEntries = [];
const exportTargets = new Set();
for (const [entry, target] of Object.entries(pkg.exports)) {
  if (typeof target === "string") {
    exportTargets.add(target);
    continue;
  }
  if ("require" in target) {
    const { import: esm, require: cjs } = target;
    if ("types" in target || !esm?.types?.endsWith(".d.ts") || !cjs?.types?.endsWith(".d.cts")) {
      throw new Error(`Missing format-specific declarations for ${entry}`);
    }
    dualEntries.push(pkg.name + entry.slice(1));
    for (const file of [esm.types, esm.default, cjs.types, cjs.default])
      exportTargets.add(file);
  } else {
    for (const file of Object.values(target)) exportTargets.add(file);
  }
}
const runtimeEntries = dualEntries.filter(entry => !entry.endsWith("/style"));
for (const file of exportTargets) await access(path.join(folder, file));
if (
  pkg.dependencies &&
  Object.values(pkg.dependencies).some((v) => v.startsWith("workspace:"))
)
  throw new Error("Unpublished workspace dependency");
const require = createRequire(import.meta.url);
const library = require(path.join(folder, "es/index.cjs"));
if (
  !library.Button ||
  !library.ButtonGroup ||
  !library.Input ||
  !library.InputPassword ||
  !library.InputGroup
)
  throw new Error("Missing CJS exports");
const { renderToString } = require("react-dom/server");
const { createElement } = require("react");
const imageEntry = require(path.join(folder, "es/image/index.cjs"));
if (!imageEntry.ImagePreview || !library.ImagePreviewAction) throw new Error("Image preview exports missing");
const previewHtml = renderToString(createElement(imageEntry.ImagePreview, {
  defaultOpen: true, popupContainer: false, src: "map.svg", previewedImgProps: { alt: "Route map" },
}));
if (!previewHtml.includes('alt="Route map"') || !previewHtml.includes('data-image-preview-stage'))
  throw new Error("Inline image preview SSR failed");
const ssr = renderToString(
  createElement(
    library.ButtonGroup,
    null,
    createElement(library.Button, { loading: true }, "SSR"),
  ),
);
const inputSsr = renderToString(
  createElement(library.Input, {
    defaultValue: "SSR input",
    placeholder: "Name",
  }),
);
const tagSsr = renderToString(createElement(library.Tag, { checkable: true, defaultValue: false }, "Draft"));
const alertSsr = renderToString(createElement(library.Alert, { status: "warning", message: "Notice" }));
if (!tagSsr.includes('aria-checked="false"') || !alertSsr.includes('role="alert"') || !alertSsr.includes("Notice"))
  throw new Error("Tag or Alert SSR output is missing");
if (!inputSsr.includes("SSR input")) throw new Error("Input SSR failed");
if (!ssr.includes('aria-busy="true"')) throw new Error("Node SSR failed");
for (const status of library.resultStatuses) {
  const html = renderToString(createElement(library.Result, {status}));
  if (!html.includes("result__" + status) || !html.includes("<svg")) throw new Error("Result SSR failed for " + status);
}
const resultSSR = renderToString(createElement(library.Result, {status:"500", title:"Server error"}));
if (!resultSSR.includes("Server error") || !resultSSR.includes("<clipPath") || !resultSSR.includes('aria-hidden="true"')) throw new Error("Result SSR failed");
const linkSSR = renderToString(createElement(library.Link, {href:"/guide", loading:true}, "Guide"));
if (!linkSSR.includes('role="link"') || !linkSSR.includes('aria-busy="true"') || linkSSR.includes('href=')) throw new Error("Link SSR failed");
for (const component of ["input", "textarea", "transfer"]) {
  const fieldCss = await readFile(path.join(folder, "es", component, "style.css"), "utf8");
  for (const selector of [".c-field-presentation__panel", ".c-button--status-primary", ".c-button__loading", ".c-loading__circle-block"]) {
    if (!fieldCss.includes(selector)) throw new Error(component + " stylesheet is missing " + selector);
  }
}
for (const component of ["time", "time-range"]) {
  const fieldCss = await readFile(path.join(folder, "es", component, "style.css"), "utf8");
  for (const selector of [
    ".c-time-field-popover .c-timepicker-container",
    "--c-trigger-available-height",
    ".c-time-field-popover .c-timepicker-container .c-timepicker-footer-btn-wrapper",
  ]) {
    if (!fieldCss.includes(selector)) throw new Error(component + " stylesheet is missing " + selector);
  }
}
for (const component of ["date", "date-range"]) {
  const fieldCss = await readFile(path.join(folder, "es", component, "style.css"), "utf8");
  for (const selector of [
    ".c-date-field-popover .c-date-panel__layout",
    "--c-trigger-available-height",
    ".c-date-field-popover .c-date-panel__main > :first-child",
  ]) {
    if (!fieldCss.includes(selector)) throw new Error(component + " stylesheet is missing " + selector);
  }
  if (!/\.c-grouped-date-current\s*\{[^}]*flex-wrap:\s*wrap/.test(fieldCss) ||
    !/\.c-grouped-date-current\s*>\s*\.c-button\s*\{[^}]*white-space:\s*normal/.test(fieldCss)) {
    throw new Error(component + " stylesheet is missing date range footer wrapping");
  }
}
const css = await readFile(path.join(folder, "es/style.css"), "utf8");
const cascaderCss = await readFile(path.join(folder, "es/cascader/style.css"), "utf8");
if (!/\.c-input__inner\s*\{[^}]*caret-color:\s*var\(--c-input-caret-color\)/.test(cascaderCss)) {
  throw new Error("Cascader stylesheet is missing the popup search input styles");
}
for (const selector of [".c-cascader-panel", ".c-selection-field__input", ".c-selected-options__remove"]) {
  if (!cascaderCss.includes(selector)) throw new Error("Cascader stylesheet is missing " + selector);
}
const splitCss = await readFile(path.join(folder, "es/split-button/style.css"), "utf8");
for (const sheet of [css, splitCss]) {
  const bordered = ":is(.c-button--variant-outline, .c-button--variant-standard)";
  for (const selector of [
    ".c-button-group--horizontal:dir(ltr) > " + bordered + " + " + bordered,
    ".c-button-group--horizontal:dir(ltr) > .c-button--variant-text + .c-button--variant-text > .c-button__border",
  ]) {
    if (!sheet.includes(selector)) throw new Error("SplitButton stylesheet is missing " + selector);
  }
}

const treeSelectCss = await readFile(path.join(folder, "es/tree-select/style.css"), "utf8");
for (const suffix of ["popup-padding-left", "popup-padding-right", "popup-padding-vertical", "option-border-radius", "option-active-background-color", "highlight-font-weight"]) {
  const token = "--c-tree-select-" + suffix;
  for (const stylesheet of [treeSelectCss, css]) {
    if (!stylesheet.includes(token + ":") || !stylesheet.includes("var(" + token + ")")) {
      throw new Error("Missing TreeSelect theme variable or consumer: " + token);
    }
  }
}
const messageCss = await readFile(path.join(folder, "es/message/style.css"), "utf8");
for (const stylesheet of [css, messageCss]) {
  if (!stylesheet.includes("--c-color-info-light-1: var(--c-blue-1)") ||
      !stylesheet.includes("--c-color-info-light-1: color-mix(in srgb, var(--c-blue-6) 20%, transparent)") ||
      !stylesheet.includes("--c-message-tonal-info-background-color: color-mix(in srgb, var(--c-sys-color-status-info) var(--c-sys-recipe-tonal-mix), transparent)") ||
      !stylesheet.includes("--c-internal-message-tonal-background-color: var(--c-message-tonal-info-background-color)")) {
    throw new Error("The tonal info Message requires its background tokens in both themes");
  }
}

for (const file of ["es/style.css", "es/badge/style.css"]) {
  const stylesheet = file === "es/style.css" ? css : await readFile(path.join(folder, file), "utf8");
  if (/^body\s*\{[^}]*\b(?:font-family|font-size|margin)\s*:/m.test(stylesheet)) {
    throw new Error(`Component CSS overrides host page typography or margin in ${file}`);
  }
}
for (const selector of [".c-calendar-header-left {", ".c-dialog-container {"]) {
  if (!css.includes(selector)) throw new Error(`Missing selector in packaged style.css: ${selector}`);
}
if (!css.includes(".c-collapse-item__header-button") || !css.includes("--c-button-md-height") || !css.includes(".c-button"))
  throw new Error("Missing platform CSS");
// Real consumer resolution through the package manifest, including explicit style imports.
const consumer = await mkdtemp(path.join(tmpdir(), "react-ui-consumer-"));
try {
  await writeFile(
    path.join(consumer, "index.html"),
    '<div id="root"></div><script type="module" src="/main.tsx"></script>',
  );
  await writeFile(
    path.join(consumer, "main.tsx"),
    `import React from 'react'; import LayoutExample from './layout-en-US'; import ProviderDemo from './provider-en-US'; import TeamUpdate from './mention-en-US'; import Destination from './autocomplete-en-US'; import TicketSearch from './search-en-US'; import DeliveryStop from './select-en-US'; import PickupCode from './verificationcode-en-US'; import OrderQuantity from './inputnumber-en-US'; import PriceRange from './slider-en-US'; import DeliveryInstructions from './textarea-en-US'; import ScrollbarDemo from './scrollbar-en-US'; import DeliverySummary from './descriptions-en-US'; import DeliveryTabs from './tabs-en-US'; import GuideContents from './anchor-en-US'; import PickupList from './list-en-US'; import PickupInstructions from './typography-en-US'; import DeliveryCities from './inputtag-en-US'; import ShipmentManifest from './watermark-en-US'; import ShipmentProgress from './steps-en-US'; import TicketCount from './countto-en-US'; import SalesTotal from './statistic-en-US'; import RoundTimer from './countdown-en-US'; import ProjectTrail from './breadcrumb-en-US'; import NotificationChannels from './checkboxeditor-en-US'; import DeliveryChecklist from './deliverychecklist-en-US'; import ReadingPanes from './readingpanes-en-US'; import WorkspaceLayout from './workspacelayout-en-US'; import PanelSize from './panelsize-en-US'; import FabricSample from './imagethumbnail-en-US'; import TrailMaps from './imagegallery-en-US'; import RoutePreview from './imagepreview-en-US'; import ShippingBackdrop from './backdrop-en-US'; import DeliveryHover from './hover-en-US'; import RippleCounter from './ripple-en-US'; import RipplePreference from './context-en-US'; import RegionCoverage from './grid-en-US'; import DeliveryStatus from './icon-en-US'; import DeliveryRating from './rate-en-US'; import DeliverySpeed from './radio-en-US'; import EmailPreferences from './checkbox-en-US'; import DeliveryNote from './ellipsis-en-US'; import DeliveryQuestions from './collapse-en-US'; import OrderHistory from './affix-en-US'; import ShipmentFeed from './infinitescroll-en-US'; import BrandPreview from './themes-en-US'; import LocalAppearance from './themeprovider-en-US'; import Updates from './backtop-en-US'; import ShippingSection from './section-en-US'; import ProjectHeader from './pageheader-en-US'; import SaveActions from './splitbutton-en-US'; import ExportMenu from './menu-en-US'; import DeliveryCard from './card-en-US'; import DeliveryHistory from './timeline-en-US'; import StorageUsage from './progressgroup-en-US'; import UploadProgress from './progress-en-US'; import ResultPreview from './result-en-US'; import GuideLink from './link-en-US'; import Feedback from './feedback-en-US'; import ProfileAvatar from './avatar-en-US'; import Reviewers from './reviewers-en-US'; import DraftHint from './tooltip-en-US'; import DeliveryUpdates from './switch-en-US'; import DeliveryEditor from './switcheditor-en-US'; import NotificationSettings from './form-en-US'; import DeliveryDetails from './trigger-en-US'; import SavedItems from './empty-en-US'; import ListPreview from './loading-en-US'; import {createRoot} from 'react-dom/client'; import {Input} from '@cedar-design/ui-react/input'; import '@cedar-design/ui-react/reset.css'; import '@cedar-design/ui-react/style'; import '@cedar-design/ui-react/input/style'; createRoot(document.getElementById('root')!).render(React.createElement(React.Fragment, null, React.createElement(LayoutExample), React.createElement(Input, {defaultValue: 'consumer'}), React.createElement(DeliveryStop), React.createElement(TicketSearch), React.createElement(Destination), React.createElement(ProviderDemo), React.createElement(TeamUpdate), React.createElement(ProfileAvatar), React.createElement(Reviewers), React.createElement(DraftHint), React.createElement(DeliveryUpdates), React.createElement(DeliveryEditor), React.createElement(NotificationSettings), React.createElement(GuideLink), React.createElement(ResultPreview), React.createElement(UploadProgress), React.createElement(StorageUsage), React.createElement(DeliveryHistory), React.createElement(DeliveryCard), React.createElement(NotificationChannels), React.createElement(DeliveryChecklist), React.createElement(ReadingPanes), React.createElement(WorkspaceLayout), React.createElement(PanelSize), React.createElement(FabricSample), React.createElement(TrailMaps), React.createElement(RoutePreview), React.createElement(ShippingBackdrop), React.createElement(DeliveryHover), React.createElement(RippleCounter), React.createElement(RipplePreference), React.createElement(RegionCoverage), React.createElement(DeliveryStatus), React.createElement(DeliveryRating), React.createElement(DeliverySpeed), React.createElement(EmailPreferences), React.createElement(DeliveryNote), React.createElement(DeliveryQuestions), React.createElement(OrderHistory), React.createElement(ShipmentFeed), React.createElement(BrandPreview), React.createElement(LocalAppearance), React.createElement(Updates), React.createElement(ShippingSection), React.createElement(ProjectHeader), React.createElement(SaveActions), React.createElement(ExportMenu), React.createElement(ProjectTrail), React.createElement(RoundTimer), React.createElement(SalesTotal), React.createElement(TicketCount), React.createElement(PickupCode), React.createElement(OrderQuantity), React.createElement(PriceRange), React.createElement(DeliveryInstructions), React.createElement(PickupList), React.createElement(GuideContents), React.createElement(DeliveryTabs), React.createElement(DeliverySummary), React.createElement(ScrollbarDemo), React.createElement(PickupInstructions), React.createElement(DeliveryCities), React.createElement(ShipmentManifest), React.createElement(ShipmentProgress), React.createElement(DeliveryDetails), React.createElement(Feedback), React.createElement(SavedItems), React.createElement(ListPreview)));`,
  );
  const demoFiles = ["text-field-defaults.tsx", "component-aliases.ts"];
  const cssImports = Object.keys(pkg.exports).filter(entry => entry.endsWith(".css"))
    .map(entry => 'import "' + pkg.name + entry.slice(1) + '";');
  await writeFile(path.join(consumer, "public-styles.ts"), cssImports.join("\n"));
  demoFiles.push("public-styles.ts");
  const aliasTypes = [`import * as root from "${pkg.name}";`];
  aliasTypes.push(
    'export const timeUpdate: root.TimePickerEmits = { onValueChange(value) { const time: string = value; void time; } };',
    'export const timeRangeUpdate: root.TimeRangePickerEmits = { onValueChange(value) { const pair: string[] = value; void pair; } };',
    'export const dateValueEvents: root.DateRangePickerEmits = { onValueChange(value) { void value; } } satisfies root.DateEmits;',
    `import type { DateRangeProps as NativeDateRangeProps } from "${pkg.name}/date-range";`,
    `import type { TimeRangeProps as NativeTimeRangeProps } from "${pkg.name}/time-range";`,
    'export const nativeRangeForm = {name:"delivery",form:"order",required:true,list:"slots",pattern:".+",minLength:2,maxLength:12} satisfies NativeDateRangeProps & NativeTimeRangeProps;',
    '// @ts-expect-error date fields accept native attributes directly',
    'root.Date.setPropsDefaults({inputAttrs:{name:"visit"}});',
    '// @ts-expect-error time fields accept native attributes directly',
    'root.Time.setPropsDefaults({inputAttrs:{name:"pickup"}});',
    '// @ts-expect-error numeric fields accept native attributes directly',
    'root.InputNumber.setPropsDefaults({inputAttrs:{required:true}});',
    '// @ts-expect-error radios accept native attributes directly',
    'root.Radio.setPropsDefaults({inputAttrs:{required:true}});',
    '// @ts-expect-error native input attributes are top-level props',
    'root.Input.setPropsDefaults({inputAttrs:{name:"parcel"}});',
    '// @ts-expect-error native textarea attributes are top-level props',
    'root.Textarea.setPropsDefaults({textareaAttrs:{name:"notes"}});',
    'root.DateRange.setPropsDefaults({placeholder:["Departure","Arrival"]});',
    'root.TimeRange.setPropsDefaults({placeholder:"Service hours"});',
    '// @ts-expect-error range fields accept shared native attributes at the top level',
    'root.DateRange.setPropsDefaults({inputAttrs:[{name:"departure"}]});',
    '// @ts-expect-error time range fields expose endpoint placeholders directly',
    'root.TimeRange.setPropsDefaults({inputAttrs:[{name:"opening"}]});',
    'root.Typography.setPropsDefaults({});',
    'root.Typography.Title.setPropsDefaults({heading:3});',
    'root.Typography.Text.setPropsDefaults({bold:true});',
    'root.Typography.Paragraph.setPropsDefaults({blockquote:true});',
    'root.ImagePreviewAction.setPropsDefaults({name:"Zoom",disabled:true});',
    'root.Popconfirm.setPropsDefaults({defaultOpen:true,confirmButtonText:"Confirm"});',
    'root.Anchor.setPropsDefaults({changeHash:false});',
    'root.Anchor.Link.setPropsDefaults({href:"#intro",title:"Introduction"});',
    'root.Carousel.Item.setPropsDefaults({});',
    'root.NavMenu.setPropsDefaults({defaultActiveItem:0});',
    'root.NavMenu.Item.setPropsDefaults({label:"Archive"});',
    'root.Select.setPropsDefaults({placeholder:"Choose a port"});',
    `import type { SelectProps, SelectEmptyValue } from "${pkg.name}/select";`,
    'const clearSelect: SelectEmptyValue = () => undefined;',
    'export const nullableSelect: SelectProps = {value:null,defaultValue:null,emptyValue:clearSelect};',
    'export function reportEmptySelect(callback: NonNullable<root.SelectProps["onValueChange"]>) { callback(null); callback(undefined); }',
    'root.Select.OptGroup.setPropsDefaults({label:"Ports"});',
    'root.Select.Option.setPropsDefaults({value:0,label:"Harbor"});',
    'root.Descriptions.setPropsDefaults({layout:"vertical"});',
    'root.Descriptions.DescriptionsItem.setPropsDefaults({span:2,label:"Owner"});',
    'root.OverflowList.setPropsDefaults({from:"start",margin:12});',
    'root.Tabs.TabPane.setPropsDefaults({title:"Notes"});',
    'root.Tabs.TabNav.setPropsDefaults({disabled:true});',
    'root.Tabs.TabItem.setPropsDefaults({lazyLoad:true});',
    'root.Tabs.TabsItems.setPropsDefaults({});',
    'root.Tabs.TabsNavs.setPropsDefaults({});',
    'root.FilterForm.setPropsDefaults({cols:2});',
    'root.Tree.setPropsDefaults({checkable:true});',
    'root.TreeSelect.setPropsDefaults({placeholder:"Choose port"});',
    'root.Upload.setPropsDefaults({listType:"picture-card"});',
    'root.Cascader.setPropsDefaults({pathMode:true});',
    'root.Cascader.CascaderPanel.setPropsDefaults({options:[{value:"port"}]});',
    'root.Calendar.setPropsDefaults({defaultValue:new Date(2024,1,29),panelWidth:320});',
    'root.Color.setPropsDefaults({defaultValue:"#112233",showText:true});',
    'root.Menu.setPropsDefaults({hideOnSelect:false});',
    'root.Menu.Option.setPropsDefaults({label:"Archive"});',
    'root.Input.GroupLabel.setPropsDefaults({});',
    'root.Checkbox.Group.setPropsDefaults({max:2,defaultValue:[1]});',
    'root.Countdown.setPropsDefaults({time:60000,autoStart:false});',
    'root.Pagination.setPropsDefaults({defaultValue:3,defaultPageSize:20,showPageSize:true});',
    'root.Overlay.setPropsDefaults({zIndex:37}); root.Drawer.setPropsDefaults({placement:"left"}); root.TableColumnManager.setPropsDefaults({inline:true});',
    'root.Table.Column.setPropsDefaults({align:"right",title:"Amount"}); root.TableColumn.setPropsDefaults({title:undefined});',
    'root.Table.Thead.setPropsDefaults({className:"header"}); root.Table.Tbody.setPropsDefaults({className:"body"});',
    'root.Table.Tr.setPropsDefaults({checked:true}); root.Table.Th.setPropsDefaults({scope:"col"});',
    'root.Table.Td.setPropsDefaults({colSpan:2});',
    'root.List.setPropsDefaults({size:"lg"}); root.List.Item.setPropsDefaults({suffix:"End"});',
    'root.Timeline.setPropsDefaults({reverse:true}); root.Timeline.Item.setPropsDefaults({dotType:"hollow"});',
    'export const typedList = root.List<{id:number}>;',
    'root.Time.setPropsDefaults({readPretty: true}); root.Time.Picker.setPropsDefaults({disableConfirm: true});',
    'root.TimeRange.setPropsDefaults({separator: " / "}); root.TimeRange.Picker.setPropsDefaults({showNextDay: true});',
    'root.InputNumber.setPropsDefaults({defaultValue: 17}); root.InputTag.setPropsDefaults({placeholder: "Warehouse"});',
    'root.VerificationCode.setPropsDefaults({length: 3}); root.Rate.setPropsDefaults({count: 4});',
    'root.AutoComplete.setPropsDefaults({placeholder: "City"}); root.Mention.setPropsDefaults({defaultValue: "Team"});',
    'root.Slider.setPropsDefaults({defaultValue: 17}); root.Search.setPropsDefaults({defaultValue: "Orders"});',
    'root.Grid.setPropsDefaults({cols: 6}); root.Grid.Item.setPropsDefaults({span: 2});',
    'root.Steps.setPropsDefaults({changeable: true}); root.Steps.Step.setPropsDefaults({status: "error"});',
    'root.Collapse.setPropsDefaults({accordion: true}); root.Collapse.Item.setPropsDefaults({headingLevel: 3});',
    'root.Breadcrumb.setPropsDefaults({maxCount: 4}); root.Breadcrumb.Item.setPropsDefaults({separator: "/"});',
    'root.Radio.setPropsDefaults({disabled: false}); root.Radio.Group.setPropsDefaults({orientation: "vertical"});',
    `import { Carousel, type CarouselSlots, type CarouselItemSlots, type CarouselEmits } from "${pkg.name}/carousel";`,
    'export const carouselRendering: CarouselSlots = {renderIndicator:({slideNumber,length})=>slideNumber+"/"+length};',
    'export const carouselContent: CarouselItemSlots = {children:"Route"};',
    'export const carouselEvents: CarouselEmits = {onChange:(current,previous,manual)=>{void [current,previous,manual];}};',
    'Carousel.setPropsDefaults({autoPlay:{interval:4000,hoverToPause:true}});',

    `import type { DialogBeforeHookContext, DialogBeforeHookDone, DialogAction, DialogBeforeClose } from "${pkg.name}/dialog";`,
    'export function completeClose(done:DialogBeforeHookDone, context:root.DialogBeforeHookContext) { if (!context.signal.aborted) done(); }',
    'export const archiveGuard:DialogBeforeClose = (payload:{action:DialogAction}, done:root.DialogBeforeHookDone, context:DialogBeforeHookContext) => completeClose(done, context);',

    `import { Transfer, type TransferInstance } from "${pkg.name}/transfer";`,
    'export function refreshTransfer(instance:root.TransferInstance | TransferInstance) { return instance.refresh(); }',
    'Transfer.setPropsDefaults({showSearch:true});',
    `import { ColorPicker, type ColorPickerRGB, type ColorPickerHSV, type ColorPickerColor as PickerColor, type ColorPickerSlots, type ColorPickerTriggerSlotProps } from "${pkg.name}/color-picker";`,
    'export const redRgb: ColorPickerRGB = {r:255,g:0,b:0}, redHsv: ColorPickerHSV = {h:0,s:1,v:1};',
    'export const redColor: PickerColor & root.ColorPickerColor = {rgb:redRgb,hsv:redHsv,hex:"FF0000"};',
    'export const triggerDescription = (scope:ColorPickerTriggerSlotProps) => scope.describedBy;',
    'export type CustomColorTrigger = NonNullable<ColorPickerSlots["default"]>;',
    'ColorPicker.setPropsDefaults({showPreset:true});',
    `import { tableProps, Table, defineTableConfig } from "${pkg.name}/table";`,
    'Table.setPropsDefaults({tableLayout:tableProps.tableLayout.default, components:{operations:({expand})=>expand ? [expand] : []}});',
    'export const inventory = defineTableConfig<{id:number; count:number}>({rowKey:"id", data:[{id:1,count:2}], columns:[{dataIndex:"count"}]});',
    `import { schedulerProps, Scheduler } from "${pkg.name}/scheduler";`,
    'Scheduler.setPropsDefaults({defaultMode:schedulerProps.defaultMode.default, resourceLabel:"Rooms", eventLayout:"columns", initialScrollMinute:570});',
    `import { DateRangePicker, dateRangeProps, dateRangePickerProps, type DateRangePickerProps } from "${pkg.name}/date-range";`,
    'export const rangePanel: DateRangePickerProps = {showNowButton:false,disabled:[true,false]};',
    '// @ts-expect-error Half-hour availability comes from the public date and time rules.',
    'export const invalidQuickTimeRule: DateRangePickerProps = {quickTimeDisabled:()=>true};',
    `import type { DateRangePopupOptions, DateRangePickerOptions, DateRangePickerEmits, DateRangeEmits, DateRangeType, DateRangePickerType, DateValue, DateSide, DateValueOptions, DateDisabledTime, DateRules, DateTimePickerOptions } from "${pkg.name}/date-range";`,
    'export const rangePopup: DateRangePopupOptions = {placement:"bottom-end",popupClass:["delivery",{compact:true}]};',
    'export const rangePicker: DateRangePickerOptions = {dayStartOfWeek:1,exchangeTime:false,role:"region","aria-label":"Delivery calendar"};',
    'export const fieldOptions: root.DateRangeProps = {popupProps:rangePopup,dateRangePickerProps:rangePicker};',
    'export type RangeContracts = [DateRangePickerEmits, DateRangeEmits, DateRangeType, DateRangePickerType, DateValue, DateSide, DateValueOptions, DateDisabledTime, DateRules, DateTimePickerOptions];',
    '// @ts-expect-error The field owns open state even when options come from a variable.',
    'export const invalidPopup: root.DatePopupOptions = {open:true};',
    '// @ts-expect-error Popup event listeners belong to the field.',
    'export const invalidListener: DateRangePopupOptions = {onClose:()=>{}};',
    '// @ts-expect-error Date owns its reference.',
    'export const invalidReference: root.DatePopupOptions = {renderReference:()=>null};',
    'const popupWithOpen = {placement:"bottom-end" as const,open:true};',
    '// @ts-expect-error Date controls its popup through the field.',
    'export const invalidDateFieldPopup: root.DateProps = {popupProps:popupWithOpen};',
    'const popupWithClose = {placement:"bottom-end" as const,onClose:()=>{}};',
    '// @ts-expect-error DateRange keeps lifecycle callbacks on the field.',
    'export const invalidRangeFieldPopup: root.DateRangeProps = {popupProps:popupWithClose};',
    '// @ts-expect-error Range grouping is configured on the field.',
    'export const invalidPicker: DateRangePickerOptions = {rangeGrouping:"endpoint"};',
    'const nestedRangeOptions = {className:"calendar",showNowButton:false};',
    '// @ts-expect-error Now visibility is configured on DateRange itself.',
    'export const invalidFieldPanel: root.DateRangeProps = {dateRangePickerProps:nestedRangeOptions};',
    'const nestedDateOptions = {dayStartOfWeek:1 as const,onChange:()=>{}};',
    '// @ts-expect-error Date owns the change callback even when options come from a variable.',
    'export const invalidDatePanel: root.DateProps = {datePickerProps:nestedDateOptions};',
    'export const standaloneRange = DateRangePicker;',
    'root.DateRange.setPropsDefaults({separator:dateRangeProps.separator.default,rangeGrouping:dateRangeProps.rangeGrouping.default});',
    'DateRangePicker.setPropsDefaults({rangeGrouping:dateRangePickerProps.rangeGrouping.default});',
    `import { dateProps, datePickerProps, type DatePickerOptions, type DatePickerInstance, type DateChangeArgs, type DateWeekStart, type DateShortcut } from "${pkg.name}/date";`,
    'export const firstDay: DateWeekStart = 1;',
    'export const calendarOptions: DatePickerOptions = {dayStartOfWeek:firstDay,showCurrent:false};',
    'export function recordDate(_panel:DatePickerInstance,...args:DateChangeArgs){return args[2];}',
    'export const appointmentShortcut: root.DateShortcut = {label:"Next appointment",value:"2026-12-09"} satisfies DateShortcut;',
    'root.Date.setPropsDefaults({variant:dateProps.variant.default,emptyValue:()=>null});',
    'root.Date.Picker.setPropsDefaults({shortcuts:datePickerProps.shortcuts.default(),shortcutsPosition:datePickerProps.shortcutsPosition.default});',
    `import { mapProps, mapSelectProps } from "${pkg.name}/map";`,
    'root.Map.setPropsDefaults({ mapType: mapProps.mapType.default, valueKeyScope: mapProps.valueKeyScope.default() });',
    'root.Map.Select.setPropsDefaults({ mapStyle: mapSelectProps.mapStyle.default() });',
    `import { peopleSelectProps } from "${pkg.name}/people-select";`,
    'root.PeopleSelect.setPropsDefaults({ defaultValue: peopleSelectProps.defaultValue.default({ multiple: true }), searchFields: peopleSelectProps.searchFields.default() });',
    `import { configProviderProps, type ConfigProviderInstance } from "${pkg.name}/config-provider";`,
    `import * as configProviderStyle from "${pkg.name}/config-provider/style";`,
    'export const providerStyleExports: Record<keyof typeof configProviderStyle, never> = configProviderStyle;',
    'export const providerRef = (node: ConfigProviderInstance | null) => node?.getAttribute("dir");',
    'root.ConfigProvider.setPropsDefaults({ global: configProviderProps.global.default });',
    `import { formProps, formItemProps } from "${pkg.name}/form";`,
    `import type { FormColProps, FormLabelFlex, FormItemAsteriskPosition, FormItemValidateStatus, FormValidateErrors, FormSubmitError } from "${pkg.name}/form";`,
    'export function layoutOptions(col: FormColProps, flex: FormLabelFlex, star: FormItemAsteriskPosition, status: FormItemValidateStatus): root.FormItemProps { return { labelColProps: col, wrapperColProps: col, labelColFlex: flex, asteriskPosition: star, validateStatus: status }; }',
    'export function validationResult(form: root.FormInstance): Promise<FormValidateErrors> { return form.validate(); }',
    `import type { FormFieldData, FormFieldRule, FormEditingError, FormInstance, FormItemEventHandler, FormItemInstance, FormValidateStatus, FormValidatedError } from "${pkg.name}/form";`,
    'export const pickupRule: FormFieldRule<string> = { validator(value, done, context) { done(value && context?.field ? undefined : "Required"); } };',
    'export const fieldEvents: root.FormItemEventHandler = { onClear: event => event?.preventDefault() } satisfies FormItemEventHandler;',
    'export function setFieldMessage(form: FormInstance, item: FormItemInstance, status: FormValidateStatus): Promise<root.FormValidateErrors<FormValidatedError>> { const data: FormFieldData = { status, message: "Already in use" }; form.setFields({ code: data }); item.getAttribute("data-field"); return form.validateField("code"); }',
    'export const editorError: root.FormEditingError = { field: "editing", message: "Finish editing" } satisfies FormEditingError;',
    'export const failedSubmit: NonNullable<root.FormProps["onSubmitFailed"]> = ({ errors }) => { const failure: FormSubmitError | undefined = errors.first; return failure?.message; };',
    'export const customErrors: root.FormValidateErrors<{ field: string; message: string; code: number }> = { first: { field: "first", message: "Required", code: 1 } };',
    `import type { FormBeforeFieldCommit, FormFieldEditMode, FormEmits, FormSlots, FormItemSlots } from "${pkg.name}/form";`,
    'export const formModes: FormFieldEditMode[] = ["direct", "click", "dblclick"] satisfies root.FormFieldEditMode[];',
    'export const beforeSave: FormBeforeFieldCommit = ({ value, previousValue }, done, { signal, event }) => { if (event?.defaultPrevented || signal.aborted) return false; done(value !== previousValue); };',
    'export const switchGuard: root.SwitchProps = { beforeCommit: beforeSave };',
    'export const formCallbacks = { onSubmit: ({values}, event) => { event.preventDefault(); return values; }, onReset: event => event.preventDefault() } satisfies FormEmits;',
    'export const formContent: FormSlots = { children: "Order" };',
    'export const itemContent: FormItemSlots = { children: "Text", label: "Order", help: "Required", extra: "Details" };',
    `import Space, { spaceProps, type SpaceInstance, type SpaceProps } from "${pkg.name}/space";`,
    `import Divider, { dividerProps, type DividerInstance, type DividerProps } from "${pkg.name}/divider";`,
    'export const spaceLayoutOptions = { size: [8, "2rem"], align: "baseline", split: "·", wrap: spaceProps.wrap.default } satisfies SpaceProps & root.SpaceProps;',
    'export const dividerLineOptions = { inset: [6, "1rem"], orientation: "vertical", type: dividerProps.type.default, thickness: 1 } satisfies DividerProps & root.DividerProps;',
    'export function layoutNodes(space: SpaceInstance, divider: DividerInstance): [root.SpaceInstance, root.DividerInstance] { return [space, divider]; }',
    'export const spaceComponent: typeof root.Space = Space;',
    'export const dividerComponent: typeof root.Divider = Divider;',
    `import type { LoadingOptions as RootOverlayOptions, LoadingElement } from "${pkg.name}";`,
    `import type { LoadingOptions as EntryOverlayOptions, LoadingOverlayProps } from "${pkg.name}/loading";`,
    'export function overlayProps(host: LoadingElement, options: RootOverlayOptions): LoadingOverlayProps { const entry: EntryOverlayOptions = options; return { host, ...entry }; }',
    '// @ts-expect-error reusable overlay options require an explicit loading state',
    'export const missingLoadingState: EntryOverlayOptions = { tip: "Refreshing" };',
    `import type { InputEmits, InputSlots, InputExpose, InputGroupSlots, InputPasswordEmits, InputPasswordSlots, InputPasswordExpose } from "${pkg.name}/input";`,
    'export const numericEvents: root.InputNumberEmits = { onValueChange(value) { const quantity: number | null | undefined = value; void quantity; } };',
    'export const inputEvents = { onClick(event) { const root: HTMLDivElement = event.currentTarget; void root; }, onValueChange(value) { const text: string | null = value; void text; }, onChange: (value, event) => { event.stopPropagation(); return value?.length; }, onPressEnter: event => event.currentTarget.select() } satisfies InputEmits;',
    'export const inputContent: InputSlots = { prefix: "USD", renderRead: value => value ?? "Empty" };',
    'export const groupContent: InputGroupSlots = { children: "Account" };',
    'export const passwordEvents: InputPasswordEmits = { ...inputEvents, onVisibilityChange: visible => Boolean(visible) };',
    'export const passwordContent: InputPasswordSlots = inputContent;',
    'export function selectInput(node: InputExpose | InputPasswordExpose) { node.focus(); node.select(); node.blur(); }',
    'export const typedInput: root.InputProps = { ...inputEvents, ...inputContent };',
    'export const typedPassword: root.InputPasswordProps = { ...passwordEvents, ...passwordContent };',
    `import type { TextareaHandle } from "${pkg.name}/textarea";`,
    'export const notesHandleProps: root.TextareaProps = { instanceRef: (handle: TextareaHandle | null) => { const current: root.TextareaHandle | null = handle; current?.focus({ preventScroll: true }); current?.textareaRef?.setSelectionRange(0, 2); current?.select(); current?.blur(); } };',
    `import type { InputHandle } from "${pkg.name}/input";`,
    'export const textHandleProps: root.InputProps = { instanceRef: (handle: InputHandle | null) => { const current: root.InputHandle | null = handle; current?.focus({ preventScroll: true }); current?.select(); current?.blur(); } };',
    `import type { InputNumberEmits, InputNumberSlots, InputNumberExpose } from "${pkg.name}/input-number";`,
    `import type { TextareaEmits, TextareaSlots, TextareaExpose } from "${pkg.name}/textarea";`,
    'export const numericProps: root.InputNumberProps = { ...({ onInput: (value, text) => value ?? text, onStep: (value, direction) => [value, direction] } satisfies InputNumberEmits), ...({ plus: "+", minus: "-", renderRead: (_value, text) => text } satisfies InputNumberSlots), instanceRef: (node: InputNumberExpose | null) => { node?.inputRef?.select(); } };',
    'export const notesProps: root.TextareaProps = { onClick: event => event.currentTarget.dataset, onClickCapture: event => event.target, ...({ onInput: event => event.currentTarget.value, onCommit: value => value } satisfies TextareaEmits), ...({ renderRead: (_value, text) => text } satisfies TextareaSlots) };',
    'export function focusNotes(node: root.TextareaExpose | TextareaExpose) { node.focus(); node.select(); }',
    `import type { TimeEmits, TimeSlots, TimePickerEmits, TimePickerSlots } from "${pkg.name}/time";`,
    'export const consumerTimeEmits: root.TimeEmits = { onChange(value, dates) { void value; void dates; }, onOpenChange(open) { void open; } } satisfies TimeEmits;',
    'export const consumerTimeSlots: root.TimeSlots = { renderRead: ({ text }) => text } satisfies TimeSlots;',
    'export const consumerTimePickerEmits: root.TimePickerEmits = { onConfirm(value, dates) { void value; void dates; } } satisfies TimePickerEmits;',
    'export const consumerTimePickerSlots: root.TimePickerSlots = { renderActions: scope => scope.canConfirm ? String(scope.value) : null } satisfies TimePickerSlots;',
    'export const consumerTimeRangeMode: root.TimePickerEmits<"time-range"> = { onConfirm: (values, dates) => values.forEach((_, i) => dates[i]?.getHours()) };',
    `import type { TimeRangeEmits, TimeRangeSlots, TimeRangePickerEmits, TimeRangePickerSlots } from "${pkg.name}/time-range";`,
    'export const consumerTimeRangeEmits: root.TimeRangeEmits = { onChange(value, dates) { void value; void dates; }, onOpenChange(open) { void open; } } satisfies TimeRangeEmits;',
    'export const consumerTimeRangeSlots: root.TimeRangeSlots = { renderRead: ({ text }) => text } satisfies TimeRangeSlots;',
    'export const consumerTimeRangePickerEmits: root.TimeRangePickerEmits = { onConfirm(value, dates) { void value; void dates; } } satisfies TimeRangePickerEmits;',
    'export const consumerTimeRangePickerSlots: root.TimeRangePickerSlots = { renderActions: scope => scope.canConfirm ? String(scope.value) : null } satisfies TimeRangePickerSlots;',
    `import type { CalendarEmits, CalendarSlots } from "${pkg.name}/calendar";`,
    'export const calendarEvents: root.CalendarEmits = { onChange: date => date.getDate(), onPanelChange: date => date.getMonth(), onModeChange: mode => mode.toUpperCase() } satisfies CalendarEmits;',
    'export const calendarContent: CalendarSlots = { renderCell: ({ date }) => date, renderHeader: ({ month, year }) => month + "/" + year } satisfies root.CalendarSlots;',
    `import type { FilterFormEmits, FilterFormSlots } from "${pkg.name}/filter-form";`,
    'export const filterEvents: root.FilterFormEmits = { onChange: (model, field) => void model[field], onCollapsedChange: collapsed => void collapsed } satisfies FilterFormEmits;',
    'export const filterSlots: FilterFormSlots = { actions: "Apply" } satisfies root.FilterFormSlots;',
    `import type { RateEmits as RatingEvents } from "${pkg.name}/rate";`,
    `import type { CheckboxGroupProps as SelectionGroup } from "${pkg.name}/checkbox";`,
    `import type { RadioEmits as SelectionEvents } from "${pkg.name}/radio";`,
    'export const ratingModel: root.RateEmits = { onValueChange: score => score?.toFixed(1) } satisfies RatingEvents;',
    'export const checkboxModel: root.CheckboxGroupProps = { onValueChange: values => values?.map(String) } satisfies SelectionGroup;',
    'export const radioModel: root.RadioGroupEmits = { onValueChange: value => String(value) } satisfies SelectionEvents;',
    `import type { SearchResolvedProps } from "${pkg.name}/search";`,
    'export function readSearchDefaults(props: root.SearchResolvedProps): number { const resolved: SearchResolvedProps = props; return resolved.maxSearchHistoryCount + resolved.fields.length + resolved.recentSearches.length; }',
    `import type { NotificationConfig } from "${pkg.name}/notification";`,
    'export const contextNotice: root.NotificationConfig = { content: "Ready", contextWrapper: ({ children }) => children } satisfies NotificationConfig;',
    `import type { ConfigProviderSlots } from "${pkg.name}/config-provider";`,
    'export const providerContent: root.ConfigProviderSlots = { children: "Content", renderEmpty: ({ component }) => component, loading: "Loading" } satisfies ConfigProviderSlots;',
    `import type { TableColumnInstance } from "${pkg.name}/table";`,
    'type ColumnHasNoMountedInstance<T extends never> = T;',
    'export type DeclarationRef = ColumnHasNoMountedInstance<TableColumnInstance | root.TableColumnInstance>;',
    `import type { EditColumnState, InsertColumnContext, TableColumnManagerBindings, TableColumnManagerExpose } from "${pkg.name}/table-column-manager";`,
    'export function checkManagerBindings(hook: root.UseTableColumnManagerReturn, instance: TableColumnManagerExpose, where: InsertColumnContext): root.EditColumnState { const state: EditColumnState = hook.getEditInitialValues(where.dataIndex); const bindings: TableColumnManagerBindings = hook.managerProps; bindings.onOpenChange(false); bindings.onConfirm(instance.getResult()); return state; }',
    `import type { SchedulerEditorAction, SchedulerEditorSlotProps, SchedulerEmits } from "${pkg.name}/scheduler";`,
    'export const schedulerNotifications: root.SchedulerEmits = { onEditorRequest(request) { const action: SchedulerEditorAction = request.action; void action; if (request.action === "edit") { const source: "event" = request.source; void source; } } } satisfies SchedulerEmits;',
    'export function editorControls(scope: root.SchedulerEditorSlotProps): SchedulerEditorSlotProps { const action: root.SchedulerEditorAction = scope.action; void action; return scope; }',
    `import type { TriggerExpose } from "${pkg.name}/trigger";`,
    'export function triggerMethods(handle: root.TriggerExpose): TriggerExpose { handle.setReference(handle.getReference()); handle.focusReference(); handle.resize(); handle.allowClose(); return handle; }',
    `import type { TreeSelectEmits, TreeSelectSlots } from "${pkg.name}/tree-select";`,
    'export const treeEvents: root.TreeSelectEmits = { onValueChange(value) { void value; } } satisfies TreeSelectEmits;',
    'export const treeSlots: root.TreeSelectSlots = { renderRead({ text }) { return text; }, renderLabel(item) { return item.label; }, renderArrowIcon({ focus, menuOpen }) { return String(focus || menuOpen); } } satisfies TreeSelectSlots;',
    `import type { PeopleSelectEmits, PeopleSelectExpose, PeopleSelectSlots } from "${pkg.name}/people-select";`,
    'export const peopleEvents: root.PeopleSelectEmits = { onValueChange(value) { void value; }, onActionError(_error, action) { const kind: "call" | "chat" = action; void kind; } } satisfies PeopleSelectEmits;',
    'export const peopleContent: PeopleSelectSlots = { renderOption: person => person.label, renderRead: ({ people, text }) => people?.length ?? text, renderActions: ({ person, disabled }) => disabled ? null : person.mobile, renderLabel: person => person.label } satisfies root.PeopleSelectSlots;',
    'export const peoplePropsForConsumer: root.PeopleSelectProps = { ...peopleEvents, ...peopleContent };',
    'export function refreshPeople(instance: PeopleSelectExpose): Promise<void> { const api: root.PeopleSelectExpose = instance; api.focus(); api.blur(); return api.refresh(); }',
    `import type { SliderEmits, SliderSlots } from "${pkg.name}/slider";`,
    'export const sliderEvents: root.SliderEmits = { onStart() {}, onChange(value) { void value; }, onEnd(value) { void value; } } satisfies SliderEmits;',
    'export const sliderContent: SliderSlots = { renderRead: (_value, text) => text, renderButton: ({ currentValue, index }) => index + ": " + currentValue } satisfies root.SliderSlots;',
    'export const sliderPropsForConsumer: root.SliderProps = { ...sliderEvents, ...sliderContent };',
    'root.Form.setPropsDefaults({ layout: formProps.layout.default, labelColProps: formProps.labelColProps.default() });',
    'root.Form.Item.setPropsDefaults({ htmlFor: "delivery-note", labelComponent: formItemProps.labelComponent.default, validateTrigger: formItemProps.validateTrigger.default });',
    `import { switchProps, type SwitchProps, type SwitchShape, type SwitchSize, type SwitchVariant, type SwitchInstance } from "${pkg.name}/switch";`,
    'export const popupHosts: root.PopupContainer[] = [false, "#app", document.body];',
    'export function triggerHost(host: root.PopupContainer): NonNullable<root.TriggerProps["popupContainer"]> { return host; }',
    'export const orientations: root.Orientation[] = ["horizontal", "vertical"];',
    'root.Switch.setPropsDefaults({ shape: switchProps.shape.default, variant: switchProps.variant.default, checkedValue: switchProps.checkedValue.default });',
    'export const switchShapes: readonly SwitchShape[] = ["default","rounded","pill"] satisfies root.SwitchShape[];',
    'export const switchSizes: readonly SwitchSize[] = ["sm","md","lg"] satisfies root.SwitchSize[];',
    'export const switchVariants: readonly SwitchVariant[] = ["default","outline","tonal","line"] satisfies root.SwitchVariant[];',
    'export const switchAppearance = { shape: switchShapes[0], size: switchSizes[0], variant: switchVariants[0] } satisfies SwitchProps & root.SwitchProps;',
    'export function focusSwitch(node: SwitchInstance | root.SwitchInstance | null) { node?.focus(); }',
    `import { popoverProps } from "${pkg.name}/popover";`,
    'root.Popover.setPropsDefaults({ placement: popoverProps.placement.default });',
    `import { tooltipProps } from "${pkg.name}/tooltip";`,
    'root.Tooltip.setPropsDefaults({ placement: tooltipProps.placement.default });',
    `import { triggerProps } from "${pkg.name}/trigger";`,
    `import type { TriggerReferenceSlotProps, TriggerSlots } from "${pkg.name}/trigger";`,
    'import { createElement as element } from "react";',
    'export const nestedAnchor = ({bindReference}: TriggerReferenceSlotProps) => element("div", null, element("button", bindReference({type:"button" as const}), "Open"));',
    'export const customTrigger = element(root.Trigger, { renderReference:nestedAnchor } satisfies TriggerSlots);',
    'root.Trigger.setPropsDefaults({ placement: triggerProps.placement.default });',
    `import { avatarProps, avatarGroupProps } from "${pkg.name}/avatar";`,
    `import { loadingProps } from "${pkg.name}/loading";`,
    `import { emptyProps } from "${pkg.name}/empty";`,
    'export const validSize = avatarProps.size.validator(32) && avatarGroupProps.maxCount.validator(2);',
    'root.Empty.setPropsDefaults({ imageSize: emptyProps.imageSize.default });',
    'root.Loading.setPropsDefaults({ type: loadingProps.type.default });',
    'root.Avatar.setPropsDefaults({ shape: avatarProps.shape.default, objectFit: avatarProps.objectFit.default });',
    'root.Avatar.Group.setPropsDefaults({ maxCount: root.avatarGroupProps.maxCount.default });',
    'export const reviewerGroup = element(root.Avatar.Group, { maxPopoverProps: { title: "Reviewers", open: true } });',
    '// @ts-expect-error AvatarGroup owns the overflow reference slot.',
    'export const invalidGroupOptions: root.AvatarGroupProps = { maxPopoverProps: { renderReference: () => null } };',
  );
  for (const [subpath, names] of componentAliases) {
    const namespace = "entry_" + subpath.replaceAll("-", "_");
    aliasTypes.push(`import * as ${namespace} from "${pkg.name}/${subpath}";`);
    for (const name of names.split(" ")) {
      const alias = "_" + name + "Component";
      const target = name === "Message" || name === "Notification" ? name + "Component" : name;
      aliasTypes.push(`export const ${alias}: typeof root.${alias} = ${namespace}.${target};`);
      aliasTypes.push(`export const ${alias}FromEntry: typeof ${namespace}.${alias} = root.${alias};`);
    }
  }
  await writeFile(path.join(consumer, "component-aliases.ts"), aliasTypes.join("\n"));
  await writeFile(path.join(consumer, "text-field-defaults.tsx"), [
    `import { Input, Textarea, inputGroupProps } from "${pkg.name}";`,
    `import { inputProps, inputPasswordProps, type InputPasswordInstance } from "${pkg.name}/input";`,
    `import { textareaProps, type WordLength, type WordSlice } from "${pkg.name}/textarea";`,
    'import { createRef } from "react";',
    'const ref = createRef<InputPasswordInstance>();',
    'const wordLength: WordLength = text => [...text].length;',
    'const wordSlice: WordSlice = (text, n) => [...text].slice(0, n).join("");',
    'Input.setPropsDefaults({ maxLength: 40, wordLength, wordSlice });',
    'Input.Password.setPropsDefaults({ visibilityToggle: true });',
    'Input.Group.setPropsDefaults({ variant: "outline" });',
    'Textarea.setPropsDefaults({ rows: 4 });',
    'export const validators = [inputProps.maxLength.validator, textareaProps.rows.validator, inputGroupProps.size.validator];',
    'export const field = <Input.Group><Input.Password ref={ref} visibilityToggle={inputPasswordProps.visibilityToggle.default} /><Textarea /></Input.Group>;',
  ].join("\n"));
  const locales = ["zh-CN", "en-US"];
  const sources = new Set();
  for await (const relative of glob("docs/**/*.{ts,tsx,js,jsx}", { cwd: folder })) {
    const page = path.join(folder, relative);
    const text = await readFile(page, "utf8");
    if (!text.includes("?raw")) continue;
    for (const specifier of sourceImports(page, text)) {
      if (specifier.endsWith(".tsx?raw")) {
        sources.add(path.resolve(path.dirname(page), specifier.slice(0, -4)));
      }
    }
  }
  // ComponentExamples also publishes paired examples discovered by Vite.
  for await (const relative of glob("src/*/__demos__/*.{zh-CN,en-US}.tsx", { cwd: folder })) {
    sources.add(path.resolve(folder, relative));
  }
  if (!sources.size) throw new Error("No copyable TSX examples found in the documentation");
  const peerModules = path.resolve(process.env.REACT_CONSUMER_MODULES ?? "node_modules");
  const supportsActivity = Boolean(createRequire(import.meta.url)(path.join(peerModules, "react")).Activity);
  const needsActivity = text => /import\s*\{[^}]*\bActivity\b[^}]*\}\s*from\s*["']react["']/.test(text);
  let activityExamples = 0;
  const exampleText = new Set();
  for (const file of sources) {
    const match = /^(.*)\.(en-US|zh-CN)\.tsx$/.exec(file);
    if (!match) throw new Error("Missing example language in " + file);
    for (const locale of locales) {
      if (!sources.has(match[1] + "." + locale + ".tsx"))
        throw new Error("Missing documentation source for " + match[1] + " in " + locale);
    }
    const relative = path.relative(folder, match[1]);
    const stem = path.basename(relative).endsWith("Demo")
      ? path.basename(relative).slice(0, -4)
      : relative.startsWith("docs" + path.sep) ? relative.slice(5) : relative;
    const filename = stem.split(path.sep).join("-").toLowerCase() + "-" + match[2] + ".tsx";
    if (demoFiles.includes(filename)) throw new Error("Duplicate consumer example filename: " + filename);
    const text = await standaloneSource(await readFile(file, "utf8"), file);
    if (!supportsActivity && needsActivity(text)) {
      activityExamples++;
      continue;
    }
    exampleText.add(text.trim());
    await writeFile(path.join(consumer, filename), text);
    demoFiles.push(filename);
  }
  let markdownExamples = 0;
  for await (const relative of glob("src/**/*.md", { cwd: folder })) {
    const markdown = await readFile(path.join(folder, relative), "utf8");
    for (const [index, match] of Array.from(markdown.matchAll(/^```tsx\r?\n([\s\S]*?)^```[ \t]*$/gm)).entries()) {
      const authored = match[1].trim();
      // Compile complete components from Markdown alongside the preview sources.
      if (!/\bexport default function\b/.test(authored)) continue;
      const filename = "markdown-" + relative.split(path.sep).join("-") + "-" + (index + 1) + ".tsx";
      const text = await standaloneSource(authored, path.join(folder, relative, filename));
      if (exampleText.has(text) || (!supportsActivity && needsActivity(text))) continue;
      exampleText.add(text);
      await writeFile(path.join(consumer, filename), text + "\n");
      demoFiles.push(filename);
      markdownExamples++;
    }
  }
  console.log(`Checking ${sources.size - activityExamples} preview examples and ${markdownExamples} additional Markdown examples in the independent consumer`);
  if (activityExamples) console.log(`${activityExamples} preview examples use Activity from React 19.2`);
  for (const locale of locales) {
    const feedbackDoc = await readFile(path.join(folder, "docs", "feedback." + locale + ".md"), "utf8");
    const feedbackSource = await readFile(path.join(folder, "docs", "FeedbackDemo." + locale + ".tsx"), "utf8");
    if (!feedbackDoc.includes("```tsx\n" + feedbackSource + "```")) throw new Error("Feedback examples differ for " + locale);
    const layoutDoc = await readFile(path.join(folder, "docs", "layout." + locale + ".md"), "utf8");
    const layoutSource = await readFile(path.join(folder, "docs", "LayoutDemo." + locale + ".tsx"), "utf8");
    if (!layoutDoc.includes("```tsx\n" + layoutSource + "```")) throw new Error("Layout examples differ for " + locale);
  }
  await mkdir(path.join(consumer, "node_modules/@types"), { recursive: true });
  for (const peer of ["react", "react-dom", "@types/react", "@types/react-dom"]) {
    await symlink(path.join(peerModules, peer), path.join(consumer, "node_modules", peer), "dir");
  }
  for (const dependency of Object.keys(pkg.dependencies ?? {})) {
    const target = path.join(consumer, "node_modules", dependency);
    await mkdir(path.dirname(target), {recursive:true});
    await symlink(path.join(folder, "node_modules", dependency), target, "dir");
  }
  await mkdir(path.join(consumer, "node_modules/@cedar-design"), {
    recursive: true,
  });
  const resolverArchive = path.join(consumer, "resolver.tgz");
  execFileSync("pnpm", ["--dir", path.resolve("packages/resolver"), "pack", "--out", resolverArchive]);
  const resolverFolder = path.join(consumer, "node_modules/@cedar-design/resolver-react");
  await mkdir(resolverFolder);
  execFileSync("tar", ["-xzf", resolverArchive, "-C", resolverFolder, "--strip-components=1"]);
  const packed = JSON.parse(
    execFileSync(
      "pnpm",
      ["--dir", folder, "pack", "--pack-destination", consumer, "--json"],
      { encoding: "utf8" },
    ),
  );
  const iconPackage = "@cedar-design/icons-react";
  const iconTarget = path.join(consumer, "node_modules", iconPackage);
  const iconArchive = path.join(consumer, "brand-icons.tgz");
  execFileSync("pnpm", [
    "--dir", path.resolve("packages/icons"), "pack", "--out", iconArchive,
  ]);
  await mkdir(iconTarget, { recursive: true });
  execFileSync("tar", ["-xzf", iconArchive, "-C", iconTarget, "--strip-components=1"]);
  const iconCheck = path.join(consumer, "check-packed-icons.mjs");
  await writeFile(iconCheck, await readFile("scripts/quality/check-packed-icons.mjs"));
  execFileSync(process.execPath, [iconCheck, iconPackage], { stdio: "inherit" });
  const installed = path.join(consumer, "node_modules/@cedar-design/ui-react");
  await mkdir(installed, { recursive: true });
  execFileSync("tar", [
    "-xzf",
    packed.filename,
    "-C",
    installed,
    "--strip-components=1",
  ]);
  for (const file of exportTargets) await access(path.join(installed, file));
  console.log(`Verified ${exportTargets.size} export targets in the installed tarball`);
  const imports = uiBuild.components.map(component => pkg.name + "/" + component);
  execFileSync(process.execPath, [path.resolve('scripts/quality/check-consumer-refs.mjs'), consumer, pkg.name], { stdio: 'inherit' });
  execFileSync(process.execPath, ["--input-type=module", "--eval", `
    import { createElement } from "react";
    import { renderToString } from "react-dom/server";
    import "react/jsx-runtime";
    const runtime = globalThis.process;
    try {
      globalThis.process = undefined;
      const { Result } = await import(${JSON.stringify(pkg.name + "/result")});
      const html = renderToString(createElement(Result, { status: "403", title: "Native ESM" }));
      if (!html.includes("<svg") || !html.includes("Native ESM")) throw new Error("Result ESM render failed");
    } finally {
      globalThis.process = runtime;
    }
  `], { cwd: consumer, stdio: "inherit" });
  const runtimeCheckFile = path.join(consumer, "check-runtime-exports.mjs");
  await writeFile(runtimeCheckFile, `
    import assert from "node:assert/strict";
    import { createRequire } from "node:module";
    const require = createRequire(import.meta.url);
    const rootESM = await import(${JSON.stringify(pkg.name)});
    const rootCJS = require(${JSON.stringify(pkg.name)});
    for (const entry of ${JSON.stringify(runtimeEntries)}) {
      const esmNames = Object.keys(await import(entry)).sort();
      const cjsNames = Object.keys(require(entry)).filter(name => name !== "__esModule").sort();
      assert.deepEqual(esmNames, cjsNames, "ESM and CommonJS exports differ for " + entry);
    }
    console.log("ESM and CommonJS exports match for ${runtimeEntries.length} packed JavaScript entries");

    const presentationPath = ${JSON.stringify(pkg.name + "/cascader/presentations")};
    for (const { presentations } of [await import(presentationPath), require(presentationPath)]) {
      if (typeof presentations.inline.component !== "function" ||
          presentations.inline.deferred(false) !== false || presentations.inline.deferred(true) !== false)
        throw new Error("Cascader inline presentation does not expose immediate selection");
    }

    const gridUtilsPath = ${JSON.stringify(pkg.name + "/grid/utils")};
    for (const { resolveItemData, setItemVisible } of [await import(gridUtilsPath), require(gridUtilsPath)]) {
      const item = resolveItemData(3, { span: 2, offset: 1 });
      if (item.span !== 3 || item.offset !== 1 || item.suffix)
        throw new Error("Grid utils did not normalize the item span and offset");
      const items = [false, false, false, true].map(suffix => ({ span: 1, offset: 0, suffix }))
        .map(item => resolveItemData(3, item));
      const result = setItemVisible({ cols: 3, collapsed: true, collapsedRows: 1, itemDataList: items });
      if (!result.overflow || result.displayIndexList.join() !== "0,1,3")
        throw new Error("Grid utils did not reserve a cell for the suffix");
    }

    for (const entry of ["date", "time"]) {
      const base = ${JSON.stringify(pkg.name)} + "/" + entry;
      if (require.resolve(base + "/picker/style") !== require.resolve(base + "/style") ||
          import.meta.resolve(base + "/picker/style") !== import.meta.resolve(base + "/style"))
        throw new Error(entry + " picker style must resolve to the component stylesheet");
    }
    const day = require("dayjs");
    const start = day("2026-12-03T22:15:00"), end = day("2026-12-04T05:45:00");
    for (const load of [path => import(path), path => require(path)]) {
      const date = await load(${JSON.stringify(pkg.name + "/date/picker/utils")});
      const time = await load(${JSON.stringify(pkg.name + "/time/picker/utils")});
      const tree = await load(${JSON.stringify(pkg.name + "/tree/utils")});
      if (!date.isCompleteRangeValue([start, end]) || date.isValidRangeValue([start, undefined]) ||
          date.normalizeRangeValue("2026-12-03").length !== 2 || date.newArray(3).length !== 3 ||
          date.mergeValueWithTime(start, end, start).format("YYYY-MM-DD HH:mm") !== "2026-12-04 22:15")
        throw new Error("Date picker utility contract mismatch");
      if (time.getColumnsFromFormat("[hour] HH:mm").list.join() !== "H,m" ||
          time.getFormattedValue([start, undefined, end], "HH:mm").join() !== "22:15,,05:45" ||
          !time.isValidRangeValue([start, end]) || time.isValidRangeValue([start, undefined]) ||
          !time.isTimeRangeNextDay(start, end) || !time.isValidInputValue("05:45", "HH:mm") ||
          time.isValidInputValue("25:45", "HH:mm") ||
          !time.isDisabledTime(start, { disabledMinutes: hour => hour === 22 ? [15] : [] }))
        throw new Error("Time picker utility contract mismatch");
      const scroll = { ownerDocument: { defaultView: null }, scrollTop: 0 };
      time.scrollTo(scroll, 80, 0);
      if (scroll.scrollTop !== 80) throw new Error("Time picker did not scroll without a browser view");
      const child = { key: 0, disabled: true, selectable: true };
      const branch = { key: "root", disabled: false, selectable: true, children: [child] };
      const nodes = tree.getFlattenTreeData([branch]);
      if (nodes.length !== 2 || nodes[1] !== child || tree.getKey2TreeNode(nodes).get(0) !== child ||
          tree.isNodeSelectable(child) || !tree.isNodeSelectable(branch) ||
          tree.isNodeExpandable(branch) !== branch.children || !tree.isLeafNode(child))
        throw new Error("Tree utility contract mismatch");
    }
    const sizes = ["xs","sm","md","lg","xl"];
    const fieldVariants = ["filled","outline","standard"];
    for (const [entry, name, fields] of [
      ["field-decorator", "fieldDecoratorProps", {size:sizes, variant:fieldVariants}],
      ["date", "dateProps", {size:sizes, variant:fieldVariants}],
      ["date-range", "dateRangeProps", {size:sizes, variant:fieldVariants}],
      ["time", "timeProps", {size:sizes, variant:fieldVariants}],
      ["time-range", "timeRangeProps", {size:sizes, variant:fieldVariants}],
      ["menu", "menuProps", {size:sizes, submenuTrigger:["click","hover"]}],
      ["split-button", "splitButtonProps", {size:sizes, variant:["default","standard","text","outline","tonal"], status:rootESM.semanticStatuses}],
      ["color-picker", "colorPickerProps", {size:sizes}],
      ["select", "selectProps", {size:sizes, variant:fieldVariants}],
      ["cascader", "cascaderProps", {variant:fieldVariants}],
      ["nav-menu", "navMenuProps", {mode:["vertical","horizontal"], size:sizes}],
      ["nav-menu", "navMenuItemProps", {optionsMode:["vertical","horizontal"]}],
      ["upload", "uploadProps", {triggerPosition:["before","after"]}],
    ]) {
      const path = ${JSON.stringify(pkg.name)} + "/" + entry;
      for (const api of [rootESM, rootCJS, await import(path), require(path)]) {
        for (const [field, values] of Object.entries(fields)) {
          const prop = api[name][field];
          if (prop.type !== String || !values.every(value => prop.validator(value)) ||
              ["invalid", 1, null].some(value => prop.validator(value)))
            throw Error(name + "." + field + " public validator mismatch");
        }
      }
    }
    const formPath = ${JSON.stringify(pkg.name + "/form")};
    if (typeof rootESM.useFormItem !== "function" || rootESM.useFormItem !== (await import(formPath)).useFormItem ||
        typeof rootCJS.useFormItem !== "function" || rootCJS.useFormItem !== require(formPath).useFormItem)
      throw new Error("Missing public form item hook");
    for (const [entry, name] of [["cascader", "cascaderProps"], ["date", "dateProps"], ["date-range", "dateRangeProps"], ["select", "selectProps"], ["time", "timeProps"], ["time-range", "timeRangeProps"], ["tree-select", "treeSelectProps"]]) {
      const subpath = await import(${JSON.stringify(pkg.name)} + "/" + entry);
      for (const api of [rootESM, rootCJS, subpath]) {
        const prop = api[name].openTriggerTarget;
        if (prop.default !== "field" || prop.type !== String || !prop.validator("field") ||
            !prop.validator("icon") || prop.validator("input")) throw Error(name + ".openTriggerTarget mismatch");
      }
    }
    const reportError = console.error;
    console.error = (...args) => {
      reportError(...args);
      if (String(args[0]).includes("useLayoutEffect does nothing on the server")) {
        throw new Error("A packed component used a browser layout effect during SSR");
      }
    };
    const React = require("react");
    const { renderToString } = require("react-dom/server");
    for (const api of [rootESM, rootCJS]) {
      for (const variant of ["default","standard","text","outline","tonal"]) {
        if (!api.alertProps.variant.validator(variant) || !api.buttonProps.variant.validator(variant))
          throw new Error("Missing feedback variant: " + variant);
        const markup = renderToString(React.createElement(api.Alert,{status:"default",variant,message:"Saved"}));
        const suffix = ["default","text"].includes(variant) ? "variant-" + variant : variant;
        if (!markup.includes("c-alert--" + suffix)) throw new Error("Alert variant class: " + variant);
      }
      const alertSurface = renderToString(React.createElement(api.ConfigProvider, {prefixCls:"desk"}, React.createElement(api.Alert, {variant:"outline", elevation:Infinity, closable:true})));
      if (!alertSurface.includes("desk-elevation--2") || !alertSurface.includes("desk-alert__close-btn")) throw Error("Alert elevation or close control class");
      const button = renderToString(React.createElement(api.Button.Group,{variant:"standard",color:"#6750a4"},
        React.createElement(api.Button,{textColor:"white"},"Save")));
      if (!button.includes("c-button--variant-standard") || !button.includes("border-color:#6750a4") ||
          !button.includes("color-mix(in srgb, #6750a4 16%, transparent)")) throw new Error("Grouped standard Button colors");
      const prefixed = renderToString(React.createElement(api.ConfigProvider, {prefixCls:"desk"},
        React.createElement(api.Button.Group, {variant:"default",elevation:true},
          React.createElement(api.Button, {loading:true}, "Save"))));
      for (const token of ["desk-button-group--horizontal","desk-elevation--1","desk-button--loading","desk-loading__circle","desk-hover-overlay"]) {
        if (!prefixed.includes(token)) throw Error("Missing configured class " + token);
      }
    }
    const localeEntry = ${JSON.stringify(pkg.name + "/locale")};
    const providerEntry = ${JSON.stringify(pkg.name + "/config-provider")};
    const providerStyleEntry = ${JSON.stringify(pkg.name + "/config-provider/style")};
    for (const load of [entry => import(entry), entry => require(entry)]) {
      if (Object.keys(await load(providerStyleEntry)).length) throw new Error("ConfigProvider style entry must be empty");
      const table = await load(${JSON.stringify(pkg.name + "/table")});
      const declared = React.createElement(rootESM.TableColumn, {title:"Delivery"},
        React.createElement(rootESM.TableColumn, {dataIndex:"amount", title:undefined}),
        React.createElement(rootESM.TableColumn, {dataIndex:"note", title:"Note"}));
      const renderColumns = () => renderToString(React.createElement(table.Table, {
        data:[{key:"a",amount:4,note:"West"}], pagination:false,
      }, declared));
      rootESM.Table.Column.setPropsDefaults({title:"Default amount"});
      try {
        const markup = renderColumns();
        if (!markup.includes(">Default amount<") || !markup.includes(">Delivery<") || !markup.includes(">Note<") || !markup.includes(">4<"))
          throw Error("Nested column configuration or explicit title override failed");
      } finally {
        rootESM.TableColumn.setPropsDefaults({title:undefined});
      }
      if (renderColumns().includes(">Default amount<")) throw Error("Column default reset failed on a retained declaration");
      const sheet = renderToString(React.createElement(table.Table, { data:[{key:"a",amount:4}], pagination:false },
        React.createElement(rootESM.TableColumn, { dataIndex:"amount", title:"Amount" })));
      if (!sheet.includes(">4<") || !sheet.includes(">Amount<") || table.Table.Column !== table.TableColumn)
        throw new Error("Packed Table failed to render a declarative column");
      const busySheet = renderToString(React.createElement(table.Table, {loading:{loading:true,tip:"Fetching inventory"},footer:"Inventory totals", data:[{key:"1",bin:"Shelf A"}],columns:[{dataIndex:"bin"}]}));
      if (!busySheet.includes('aria-busy="true"') || !busySheet.includes("Fetching inventory") || !busySheet.includes("Shelf A") || !busySheet.includes("Inventory totals")) throw new Error("Packed Table loading or footer SSR failed");
      const pager = await load(${JSON.stringify(pkg.name + "/pagination")});
      const pageHtml = renderToString(React.createElement(pager.Pagination, {total:25, defaultValue:2}));
      if (!pageHtml.includes('aria-current="page"') || !pageHtml.includes(">2<")) throw new Error("Packed Pagination failed SSR");
      const core = await load(${JSON.stringify(pkg.name + "/table/core")});
      const gridHtml = renderToString(React.createElement(core.default,{columns:[{dataIndex:"name",title:"Name"}],data:[{name:"Ada"}],"aria-label":"Projects"}));
      if(core.default !== core.TableCore || !gridHtml.includes("Ada") || !gridHtml.includes('headers="') || !gridHtml.includes('aria-label="Projects"')) throw new Error("TableCore SSR failed");
      const {useTableFilters} = await load(${JSON.stringify(pkg.name + "/table/features/filter")});
      const {filterTableData} = await load(${JSON.stringify(pkg.name + "/table/features/filter/client")});
      const {useTableSorting} = await load(${JSON.stringify(pkg.name + "/table/features/sort")});
      const {sortTableData} = await load(${JSON.stringify(pkg.name + "/table/features/sort/client")});
      function TableFeatures() {
        const columns = [{dataIndex:"status",filterable:{defaultFilteredValue:["ready"],filter:(values,row)=>values.includes(row.status)}},
          {dataIndex:"id",sortable:{defaultSortOrder:"ascend",sortDirections:["ascend"]}}];
        const {filters} = useTableFilters({columns});
        const {sorter} = useTableSorting({columns});
        const rows = [{id:3,status:"ready"},{id:2,status:"hold"},{id:1,status:"ready"}];
        return sortTableData(filterTableData(rows,filters,columns),sorter,columns).map(row=>row.id).join(",");
      }
      if(renderToString(React.createElement(TableFeatures))!=="1,3") throw new Error("Packed table sorting/filtering composition failed");
      const card = await load(${JSON.stringify(pkg.name + "/card")});
      const markupCard = renderToString(React.createElement(card.Card, {title:"Shipping",headingLevel:3,
        floatingContent:"Hidden details",imageAlt:"Cover",imageSrc:"/cover.png"}));
      if (!markupCard.includes("<h3") || !markupCard.includes("Shipping") || !markupCard.includes("inert") ||
          !markupCard.includes('alt="Cover"') || card.cardProps.variant.default !== "outline") throw new Error("Card SSR contract failed");
      const counter = await load(${JSON.stringify(pkg.name + "/count-to")});
      const initialCount = renderToString(React.createElement(counter.CountTo, {from:-12.345,to:99,precision:2}));
      if (!initialCount.includes(">-12.35<") || counter.countToProps.duration.default !== 2000) throw new Error("CountTo SSR failed");
      const statistic = await load(${JSON.stringify(pkg.name + "/statistic")});
      const date = renderToString(React.createElement(statistic.Statistic, {
        value:new Date(2026, 1, 3, 8, 9, 7), format:"YYYY/MM/DD [at] HH:mm:ss"
      }));
      if (!date.includes("2026/02/03 at 08:09:07")) throw new Error("Packaged Statistic date formatting failed");
      const formatted = renderToString(React.createElement(statistic.Statistic, {value:1234.5,precision:2,showGroupSeparator:true}));
      if (!formatted.includes(">1,234<") || !formatted.includes(".50")) throw new Error("Statistic SSR failed");
      const countdown = await load(${JSON.stringify(pkg.name + "/countdown")});
      const initial = renderToString(React.createElement(countdown.Countdown, {time:90061007,format:"HH:mm:ss.SSS"}));
      if (!initial.includes(">25:01:01.007<") || countdown.countdownProps.time.default !== 0) throw new Error("Countdown SSR failed");
      const ui = await load(${JSON.stringify(pkg.name)});
      const breadcrumb = await load(${JSON.stringify(pkg.name + "/breadcrumb")});
      const trail = renderToString(React.createElement(breadcrumb.Breadcrumb, {routes:[
        {label:"Projects",path:"/projects"},{label:"Draft",path:"/draft"}
      ]}));
      if (!trail.includes('href="/projects"') || !trail.includes('aria-current="page"') ||
          breadcrumb.default.Item !== breadcrumb.BreadcrumbItem) throw new Error("Breadcrumb SSR failed");
      const renderedPaths = [];
      const collapsedTrail = React.createElement(breadcrumb.Breadcrumb, {
        routes:["a","b","c","d"].map(label => ({label,path:"/"+label})), maxCount:2,
        itemRender:({paths}) => { renderedPaths.push(paths.join("/")); return paths.join("/"); },
      });
      const collapsedMarkup = renderToString(React.createElement(ui.ConfigProvider, {prefixCls:"desk"}, collapsedTrail));
      if (!collapsedMarkup.includes("desk-breadcrumb-item__separator")) throw Error("Breadcrumb prefix mismatch");
      const glyphTrail = renderToString(React.createElement(breadcrumb.Breadcrumb, {maxCount:2, routes:[
        {label:"A",path:"/a",children:[{label:"Child",path:"/child"}]}, {label:"B",path:"/b"},
        {label:"C",path:"/c"}, {label:"D",path:"/d"}]}));
      if (!glyphTrail.includes("M38 25v-2h2v2z") || !glyphTrail.includes("M39.6 17.443 24.04")) throw Error("Breadcrumb glyph mismatch");
      if (renderedPaths.join(",") !== "a,a/b/c/d") throw Error("Collapsed Breadcrumb rendered hidden labels");
      const rate = await load(${JSON.stringify(pkg.name + "/rate")});
      const grid = await load(${JSON.stringify(pkg.name + "/grid")});
      if(grid.default.Item !== grid.GridItem) throw new Error("Grid.Item export mismatch");
      const layout = renderToString(React.createElement(grid.Grid,{cols:{xs:3,lg:12}},React.createElement(grid.GridItem,{suffix:true},({overflow})=>overflow?"hidden":"visible")));
      if(!layout.includes("repeat(3, minmax(0px, 1fr))") || !layout.includes("3 / span 1") || !layout.includes("visible")) throw new Error("Grid SSR failed");
      const icon = await load(${JSON.stringify(pkg.name + "/icon")});
      for (const [name, path, key, value, override, member, baseProps] of [
        ["Scrollbar", "scrollbar", "outerClass", "order-feed", "audit-feed"],
        ["Time", "time", "readPretty", true, false],
        ["TimePicker", "time", "disableConfirm", true, false, "Picker"],
        ["TimeRange", "time-range", "readPretty", true, false],
        ["TimeRangePicker", "time-range", "disableConfirm", true, false, "Picker"],
        ["InputNumber", "input-number", "defaultValue", 17, 23],
        ["InputTag", "input-tag", "placeholder", "Imported", "Reviewed"],
        ["VerificationCode", "verification-code", "length", 3, 5],
        ["Rate", "rate", "count", 3, 4],
        ["AutoComplete", "auto-complete", "placeholder", "Imported", "Reviewed"],
        ["Mention", "mention", "defaultValue", "Imported", "Reviewed"],
        ["Slider", "slider", "defaultValue", 17, 23],
        ["Search", "search", "defaultValue", "Imported", "Reviewed"],
        ["List", "list", "size", "lg", "sm"],
        ["ListItem", "list", "prefix", "Imported", "Reviewed", "Item"],
        ["Timeline", "timeline", "orientation", "horizontal", "vertical"],
        ["TimelineItem", "timeline", "dotColor", "red", "blue", "Item"],
        ["Thead", "table", "className", "orders-head", "audit-head", "Thead"],
        ["Tbody", "table", "className", "orders-body", "audit-body", "Tbody"],
        ["Tr", "table", "checked", true, false, "Tr"],
        ["Th", "table", "scope", "col", "row", "Th"],
        ["Td", "table", "colSpan", 3, 2, "Td"],
        ["Overlay", "overlay", "zIndex", 37, 12, undefined, {open:true, popupContainer:false}],
        ["Drawer", "drawer", "title", "Imported", "Reviewed", undefined, {open:true, popupContainer:false}],
        ["TableColumnManager", "table-column-manager", "inline", true, false],
        ["TypographyText", "typography", "bold", true, false, "Text"],
        ["TypographyTitle", "typography", "heading", 3, 5, "Title"],
        ["TypographyParagraph", "typography", "blockquote", true, false, "Paragraph"],
        ["CheckboxGroup", "checkbox", "orientation", "vertical", "horizontal", "Group"],
        ["Popconfirm", "popconfirm", "defaultOpen", true, false, undefined, {children:React.createElement("button",null,"Remove")}],
        ["Anchor", "anchor", "showLine", false, true],
        ["AnchorLink", "anchor", "href", "#intro", "#details", "Link"],
        ["NavMenu", "nav-menu", "disabled", true, false, undefined, {children:React.createElement(ui.NavMenuItem,{label:"Orders"})}],
        ["NavMenuItem", "nav-menu", "label", "Archive", "Restore", "Item"],
        ["Menu", "menu", "defaultOpen", true, false, undefined, {children:React.createElement("button",null,"Actions")}],
        ["MenuOption", "menu", "label", "Archive", "Restore", "Option"],
        ["Select", "select", "placeholder", "Choose port", "Choose station"],
        ["Option", "select", "label", "Harbor", "Pier", "Option"],
        ["Optgroup", "select", "label", "Ports", "Stations", "OptGroup"],
        ["Descriptions", "descriptions", "layout", "vertical", "inline-auto"],
        ["OverflowList", "overflow-list", "margin", 12, 0],
        ["Tabs", "tabs", "variant", "card", "outline"],
        ["FilterForm", "filter-form", "collapsible", false, true],
        ["Tree", "tree", "size", "lg", "sm"],
        ["TreeSelect", "tree-select", "placeholder", "Choose port", "Choose station"],
        ["Upload", "upload", "accept", ".png", ".pdf"],
        ["Cascader", "cascader", "placeholder", "Choose port", "Choose station"],
        ["CascaderPanel", "cascader", "options", [{value:"port"}], [{value:"station"}], "CascaderPanel"],
        ["Calendar", "calendar", "panelWidth", 320, 280, undefined, {panel:true, defaultValue:new Date(2024,1,29)}],
        ["Color", "color", "defaultValue", "#112233", "#445566", undefined, {readPretty:true}],
        ["Countdown", "countdown", "time", 60000, 120000],
        ["Pagination", "pagination", "defaultValue", 3, 2, undefined, {total:100, responsive:false}],
        ["Grid", "grid", "cols", 5, 9],
        ["GridItem", "grid", "span", 3, 2, "Item"],
        ["Steps", "steps", "orientation", "vertical", "horizontal"],
        ["Step", "steps", "title", "Imported", "Reviewed", "Step"],
        ["Collapse", "collapse", "bordered", false, true],
        ["CollapseItem", "collapse", "headingLevel", 3, 2, "Item"],
        ["Radio", "radio", "disabled", true, false],
        ["RadioGroup", "radio", "orientation", "vertical", "horizontal", "Group"],
        ["Breadcrumb", "breadcrumb", "routes", [{label:"Imported",path:"/a"}], [{label:"Reviewed",path:"/b"}]],
        ["BreadcrumbItem", "breadcrumb", "href", "/a", "/b", "Item"],
        ["Affix", "affix", "zIndex", 37, 12],
        ["BackTop", "back-top", "bottom", 37, 12],
        ["InfiniteScroll", "infinite-scroll", "status", "finished", "loading"],
        ["SplitButton", "split-button", "disabled", true, false],
        ["Result", "result", "title", "Imported", "Reviewed"],
        ["Section", "section", "title", "Imported", "Reviewed"],
        ["Card", "card", "title", "Imported", "Reviewed"],
        ["Progress", "progress", "percent", 37, 12],
        ["CountTo", "count-to", "from", 37, 12],
        ["ThemeProvider", "theme-provider", "tag", "section", "article"],
        ["ProgressGroup", "progress-group", "ariaLabel", "Imported", "Reviewed"],
        ["Link", "link", "underline", "always", "none"],
        ["Link", "link", "href", "/guide", "/manual"],
        ["Link", "link", "loading", true, false, undefined, {href:"/guide"}],
        ["PageHeader", "page-header", "title", "Imported", "Reviewed"],
        ["Statistic", "statistic", "title", "Imported", "Reviewed"],
        ["Icon", "icon", "size", 37, 12],
        ["Ellipsis", "ellipsis", "lineClamp", 3, 2],
      ]) {
        const entry = await load(${JSON.stringify(pkg.name + "/")} + path);
        const component = member ? entry.default[member] : entry.default;
        if (component !== ui[name]) throw Error(name + " root and subpath identity mismatch");
        const render = props => renderToString(React.createElement(component, {...baseProps, ...props}));
        const original = render({});
        const configured = render({[key]: value});
        const overridden = render({[key]: override});
        if (configured === original || configured === overridden) throw Error(name + " default fixture produced identical markup");
        ui[name].setPropsDefaults({[key]: value});
        try {
          if (render({}) !== configured || render({[key]: override}) !== overridden)
            throw Error(name + " configured default or explicit override failed");
        } finally {
          component.setPropsDefaults({[key]: undefined});
        }
        if (render({}) !== original) throw Error(name + " default reset failed");
      }
      const spinnerButton = await load(${JSON.stringify(pkg.name + "/button")});
      const spinnerMarkup = renderToString(React.createElement(ui.ConfigProvider, {loading: React.createElement("i", null, "Custom spinner")},
        React.createElement(spinnerButton.Button, {loading: true, loadingSize: 19}, "Save")));
      if (!spinnerMarkup.includes("Custom spinner") || !spinnerMarkup.includes("font-size:19px")) throw Error("Packed Button loading configuration failed");
      const textInputEntry = await load(${JSON.stringify(pkg.name + "/input")});
      const textAreaEntry = await load(${JSON.stringify(pkg.name + "/textarea")});
      for (const Field of [textInputEntry.Input, textAreaEntry.Textarea]) {
        let calls = 0;
        const wordLength = text => { calls++; return Array.from(text).length; };
        const render = props => renderToString(React.createElement(Field, {
          editMode: "direct", defaultValue: "🍁ab", wordLength, ...props
        }));
        render({ maxLength: 2 });
        render({ maxLength: 0, showWordLimit: true });
        if (calls !== 0) throw Error("Packed field counted text without a counter or an error limit");
        const html = render({ maxLength: {length: 2, errorOnly: true}, showWordLimit: true });
        if (calls !== 1 || !html.includes('aria-invalid="true"') || !html.includes("🍁ab"))
          throw Error("Packed field did not preserve and flag an over-limit value");
      }
      if (textInputEntry.inputProps !== ui.inputProps || textInputEntry.inputGroupProps !== ui.inputGroupProps ||
          textInputEntry.inputPasswordProps !== ui.inputPasswordProps || textAreaEntry.textareaProps !== ui.textareaProps ||
          textAreaEntry._TextareaComponent !== ui.Textarea || ui.textareaProps.resize.default !== true ||
          !ui.inputProps.maxLength.validator({ length: 4 }) || ui.inputProps.maxLength.validator(-1)) {
        throw new Error("Packed text field definitions differ");
      }
      textAreaEntry.default.setPropsDefaults({ rows: 6 });
      try {
        if (!renderToString(React.createElement(ui.Textarea)).includes('rows="6"')) throw new Error("Packed Textarea defaults failed");
      } finally { ui.Textarea.setPropsDefaults({ rows: undefined }); }

      if (textInputEntry.default !== ui.Input || ui.Input.Group !== ui.InputGroup ||
          ui.Input.GroupLabel !== ui.InputGroupLabel || ui.Input.Password !== ui.InputPassword ||
          textInputEntry._InputComponent !== ui.Input || textInputEntry._InputPasswordComponent !== ui.InputPassword ||
          textInputEntry._InputGroupComponent !== ui.InputGroup || textInputEntry._InputGroupLabelComponent !== ui.InputGroupLabel) {
        throw new Error("Input compound export mismatch");
      }
      const groupedField = disabled => renderToString(React.createElement(ui.InputGroup,{disabled:true},
        React.createElement(textInputEntry.Input,{editMode:"direct",disabled,"aria-label":"Domain"})));
      if (!/<input\\b[^>]*\\sdisabled=""/.test(groupedField(undefined)) || /<input\\b[^>]*\\sdisabled=""/.test(groupedField(false))) {
        throw new Error("Input subpath did not inherit or override the root InputGroup state");
      }
      ui.InputGroupLabel.setPropsDefaults({});
      const groupLabel = renderToString(React.createElement(ui.Input.GroupLabel, {id: "site-suffix"}, ".org"));
      if (!groupLabel.startsWith("<span") || !groupLabel.includes('id="site-suffix"') || !groupLabel.includes(">.org</span>")) {
        throw Error("Packed InputGroupLabel span or native attributes differ");
      }
      const masked = renderToString(React.createElement(ui.Form, {readPretty: true},
        React.createElement(ui.Input.Group, null, React.createElement(ui.Input.Password, {visibility: true, value: "demo-pass"}))));
      if (masked.includes("demo-pass") || !masked.includes("••••••")) throw new Error("Input.Password SSR read mode failed");

      const buttonEntry = await load(${JSON.stringify(pkg.name + "/button")});
      if (buttonEntry.default !== ui.Button || buttonEntry.Button.Group !== ui.ButtonGroup ||
          buttonEntry._ButtonComponent !== ui._ButtonComponent || buttonEntry._ButtonGroupComponent !== ui._ButtonGroupComponent ||
          ui.buttonProps !== buttonEntry.buttonProps || ui.buttonGroupProps !== buttonEntry.buttonGroupProps ||
          ui.buttonProps.htmlType.default !== "button" || ui.buttonGroupProps.variant.default !== "outline") {
        throw new Error("Button public entry mismatch");
      }
      ui.Button.setPropsDefaults({ block: true });
      try {
        const markup = renderToString(React.createElement(buttonEntry.Button.Group, null, React.createElement(ui.Button, null, "Save")));
        if (!markup.includes("button--block")) throw new Error("Button defaults missing in packed consumer");
      } finally {
        ui.Button.setPropsDefaults({ block: undefined });
      }

      ui.Loading.setPropsDefaults({ radius: 12, tip: "Processing order" });
      try {
        const busy = renderToString(React.createElement(buttonEntry.Button, { loading: true }, "Save"));
        if (!busy.includes("width:24px") || !busy.includes(">Processing order<") || !busy.includes('aria-busy="true"'))
          throw new Error("Packed Button did not apply Loading defaults from the root entry");
      } finally {
        ui.Loading.setPropsDefaults({ radius: undefined, tip: undefined });
      }

      const verification = await load(${JSON.stringify(pkg.name + "/verification-code")});
      if (ui.VerificationCode !== verification.default || verification.verificationCodeProps !== ui.verificationCodeProps)
        throw new Error("VerificationCode exports differ across entries");
      if (verification.verificationCodeProps.emptyValue.default !== undefined)
        throw new Error("VerificationCode emptyValue should defer to the editor fallback");
      const maskedCode = renderToString(React.createElement(verification.default,{length:4,defaultValue:"1234",masked:true,ariaLabel:"Code"}));
      if (maskedCode.split('value="•"').length !== 5 || !maskedCode.includes('aria-label="Code 4/4"'))
        throw new Error("Packed VerificationCode SSR failed");
      const codeCells = maskedCode.match(/<input[^>]*>/g) ?? [];
      const autofill = ["one-time-code", "off", "off", "off"];
      if (codeCells.length !== autofill.length || codeCells.some((cell, index) =>
        !cell.toLowerCase().includes('autocomplete="' + autofill[index] + '"') ||
        !cell.toLowerCase().includes('inputmode="numeric"')))
        throw new Error("Packed VerificationCode keyboard or autofill hint mismatch");
      const typography = await load(${JSON.stringify(pkg.name + "/typography")});
      const heading = renderToString(React.createElement(typography.Typography.Title,{heading:3,bold:true},"Dispatch"));
      if (typography.typographyTitleProps !== ui.typographyTitleProps || typography.typographyTitleProps.heading.default !== 1 ||
          typography.typographyEmits !== ui.typographyEmits || typography.default !== ui.Typography || typography.default.Title !== ui.TypographyTitle ||
          !heading.includes("<h3") || !heading.includes("<b>Dispatch</b>")) throw new Error("Typography export or SSR failed");
      const scrollbar = await load(${JSON.stringify(pkg.name + "/scrollbar")});
      const scrollStyle = [false, "padding-left: 6px; --edge: red", [{paddingLeft:10}]];
      const scrollHtml = renderToString(React.createElement(scrollbar.default,
        {type:"track", "aria-label":"Archive", outerStyle:scrollStyle}, "Content"));
      if (scrollbar.default !== ui.Scrollbar || scrollbar.scrollbarProps !== ui.scrollbarProps ||
          !scrollHtml.includes("c-scrollbar-type-track") || !scrollHtml.includes('aria-label="Archive"') ||
          !scrollHtml.includes("padding-left:10px;--edge:red")) throw new Error("Scrollbar export or SSR failed");
      const descriptions = await load(${JSON.stringify(pkg.name + "/descriptions")});
      descriptions.DescriptionsItem.setPropsDefaults({label:"Owner",span:2});
      try {
        const rows = React.createElement(ui.Descriptions, {column:3,layout:"vertical"},
          React.createElement(ui.DescriptionsItem,null,"Sam"),React.createElement(ui.DescriptionsItem,{span:1,label:"State"},"Ready"));
        const html = renderToString(rows);
        if (!html.includes('colSpan="2">Owner</th>') || !html.includes('colSpan="1">State</th>')) throw Error("Packed description item defaults failed");
      } finally {
        ui.DescriptionsItem.setPropsDefaults({label:undefined,span:undefined});
      }

      const tableHtml = renderToString(React.createElement(descriptions.default, {title:"Shipment",column:{xs:2},data:[{label:"Status",value:"Delivered"}]}));
      if (descriptions.default !== ui.Descriptions || descriptions.DescriptionsItem !== ui.Descriptions.DescriptionsItem ||
          descriptions.descriptionsProps !== ui.descriptionsProps || !tableHtml.includes('colSpan="3"') || !tableHtml.includes('aria-label="Shipment"'))
        throw new Error("Descriptions export or SSR failed");
      const tabs = await load(${JSON.stringify(pkg.name + "/tabs")});
      const tabsHtml = renderToString(React.createElement(tabs.default, {}, React.createElement(tabs.TabPane,{name:"a",title:"Order"},"Confirmed")));
      if (tabs.default !== ui.Tabs || tabs.TabPane !== ui.Tabs.TabPane || tabs.tabsProps !== ui.tabsProps ||
          !tabsHtml.includes('role="tabpanel"') || !tabsHtml.includes('aria-selected="true"')) throw new Error("Tabs export or SSR failed");
      const splitTabs = React.createElement(tabs.Tabs, {defaultValue:"1", destroyOnHide:true},
        React.createElement(tabs.TabsNavs, null,
          React.createElement(tabs.TabNav, {name:1, title:"Numeric"}),
          React.createElement(tabs.TabNav, {name:"1", title:"Text"})),
        React.createElement(tabs.TabsItems, null,
          React.createElement(tabs.TabItem, {name:1}, "numeric content"),
          React.createElement(tabs.TabItem, {name:"1"}, "text content")));
      const splitHtml = renderToString(splitTabs);
      const tabButtons = splitHtml.match(/<button[^>]+role="tab"[^>]*>/g) ?? [];
      const selectedPanel = tabButtons[1]?.match(/aria-controls="([^"]+)"/)?.[1];
      if (tabButtons.length !== 2 || !tabButtons[0].includes('aria-selected="false"') ||
          !tabButtons[1].includes('aria-selected="true"') || !selectedPanel ||
          !splitHtml.includes('id="' + selectedPanel + '" role="tabpanel"') ||
          !splitHtml.includes("text content") || splitHtml.includes("numeric content"))
        throw new Error("Split Tabs SSR must select and mount the panel with the same typed name");

      const anchor = await load(${JSON.stringify(pkg.name + "/anchor")});
      const anchorHtml = renderToString(React.createElement(anchor.default, {}, React.createElement(anchor.AnchorLink,{href:"#package",title:"Parcel"})));
      if (anchor.default !== ui.Anchor || anchor.AnchorLink !== ui.Anchor.Link || anchor.anchorProps !== ui.anchorProps ||
          !anchorHtml.includes('href="#package"') || !anchorHtml.includes(">Parcel<")) throw new Error("Anchor export or SSR failed");
      const list = await load(${JSON.stringify(pkg.name + "/list")});
      const listHtml = renderToString(React.createElement(list.default,{data:["Paris"],renderItem:({item})=>React.createElement(list.ListItem,{key:item},item)}));
      if (list.listProps !== ui.listProps || list.listProps.scrollbar.default !== true || list.default !== ui.List || ui.List.Item !== list.ListItem || !listHtml.includes('role="listitem"') || !listHtml.includes(">Paris<"))
        throw new Error("List export or SSR failed");
      const virtualListHtml = renderToString(React.createElement(ui.ConfigProvider, {prefixCls:"shipping"},
        React.createElement(list.default, {data:["Paris"], virtualListProps:{height:80},
          renderItem:({item})=>React.createElement(list.ListItem, {key:item}, item)})));
      for (const name of ["shipping-list--bordered","shipping-virtual-list","shipping-list--virtual","shipping-list-item__main"]) {
        if (!virtualListHtml.includes(name)) throw new Error("Missing prefixed List class in SSR: " + name);
      }
      const filters=await load(${JSON.stringify(pkg.name + "/filter-form")});
      const filterHtml=renderToString(React.createElement(filters.default,{cols:2,fields:[{field:"query",component:ui.Input,label:"Project"}],defaultValue:{query:"build"}}));
      if(ui.FilterForm!==filters.default || !filterHtml.includes("Project") || !filterHtml.includes('value="build"')) throw Error("FilterForm entry or SSR mismatch");
      const schedule=await load(${JSON.stringify(pkg.name + "/scheduler/core")});
      const adapters=await load(${JSON.stringify(pkg.name + "/scheduler/adapters")});
      const timeZone = "Europe/Berlin";
      const seed = {
        id: "review", title: "Review",
        start: adapters.schedulerZonedDate("2026-10-19T09:00", timeZone),
        end: adapters.schedulerZonedDate("2026-10-19T09:30", timeZone),
      };
      const recurrence = adapters.expandSchedulerRRule({ event: seed, rule: "FREQ=WEEKLY;BYDAY=MO;COUNT=2", timeZone }, {
        start: new Date("2026-10-19T00:00:00Z"), end: new Date("2026-10-27T00:00:00Z"),
      });
      const ical = adapters.exportSchedulerICalendar([seed], { stamp: "2026-10-19T00:00:00Z" });
      if (recurrence.map(item => item.originalStart).join(",") !== "2026-10-19T07:00:00.000Z,2026-10-26T08:00:00.000Z" ||
          adapters.importSchedulerICalendar(ical).events[0]?.id !== seed.id ||
          typeof adapters.createSchedulerPrintHtml !== "function" || typeof adapters.createSchedulerMemoryProvider !== "function" ||
          "expandSchedulerRRule" in schedule)
        throw Error("Scheduler adapter entry mismatch");
      const people=await load(${JSON.stringify(pkg.name + "/people-select")});
      const peopleHtml=renderToString(React.createElement(people.default,{isLabel:true,value:"owner",options:[{value:"owner",label:"Project owner"}]}));
      if(people.default!==ui.PeopleSelect || !peopleHtml.includes("Project owner")) throw Error("PeopleSelect entry or SSR mismatch");
      const tables=await load(${JSON.stringify(pkg.name + "/table")});
      if (!ui.tableProps || tables.tableProps !== ui.tableProps || tables.tableProps.data.default() === tables.tableProps.data.default()) throw Error("Table property export or default factory mismatch");
      tables.Table.setPropsDefaults({components:{operations:()=>[{name:"status",title:"Delivery status",render:()=>"Received"}]}});
      const operationHtml=renderToString(React.createElement(ui.Table,{data:[{key:"1"}]}));
      tables.Table.setPropsDefaults({components:undefined});
      if(!operationHtml.includes("Delivery status") || !operationHtml.includes("Received")) throw Error("Table configured operation SSR mismatch");
      const customVirtualBody = renderToString(React.createElement(tables.default, {
        data: Array.from({length: 100}, (_, index) => ({key: String(index), location: "Depot " + index})),
        columns: [{dataIndex: "location", title: "Depot"}], pagination: false,
        virtualListProps: {height: 60, buffer: 0, fixedSize: true, estimatedSize: 30},
        renderBody: props => React.createElement("tbody", {...props, "data-custom-body": ""}),
      }));
      if (!customVirtualBody.includes('data-custom-body=""') || !customVirtualBody.includes('data-virtual-index="0"') ||
          !customVirtualBody.includes('headers="') || customVirtualBody.includes('aria-rowcount=') ||
          customVirtualBody.includes('aria-rowindex=') || customVirtualBody.includes('>Depot 99<'))
        throw new Error("Table custom virtual body or header associations failed in SSR");
      const customVirtualRow = renderToString(React.createElement(tables.default, {
        height: 60,
        data: Array.from({length: 100}, (_, index) => ({key: String(index), location: "Depot " + index})),
        columns: [{dataIndex: "location", title: "Depot"}], pagination: false,
        virtualListProps: {height: 60, buffer: 0, fixedSize: true, estimatedSize: 30},
        summary: () => [{key: "total", location: "Inventory total"}],
        renderSummaryCell: ({record}) => React.createElement("strong", null, record.location),
        renderRow: ({record, props}) => React.createElement("tr", {...props, "data-custom-row": record.key}),
        renderCellElement: ({record, props}) => React.createElement("td", {...props, "data-custom-cell": record.key}),
        renderHeaderCellElement: ({props, surface}) => React.createElement("th", {...props, "data-custom-heading": surface, "aria-label": "Inventory locations"}),
        renderHead: props => React.createElement("thead", {...props, "data-custom-head": ""}),
      }));
      if (!customVirtualRow.includes('data-custom-row="0"') || !customVirtualRow.includes('data-custom-row="total"') ||
          !customVirtualRow.includes('data-custom-cell="0"') || !customVirtualRow.includes('data-custom-cell="total"') ||
          !customVirtualRow.includes("<strong>Inventory total</strong>") ||
          !customVirtualRow.includes('data-custom-heading="header"') || (customVirtualRow.match(/aria-label="Inventory locations"/g) ?? []).length !== 3 ||
          (customVirtualRow.match(/data-custom-head=""/g) ?? []).length !== 1 ||
          !customVirtualRow.includes('headers="') || customVirtualRow.includes('aria-rowcount=') ||
          customVirtualRow.includes('aria-rowindex=') || customVirtualRow.includes('>Depot 99<'))
        throw new Error("Table custom data and summary rows or cells failed in SSR");
      const scheduleUi=await load(${JSON.stringify(pkg.name + "/scheduler")});
      const agendaHtml=renderToString(React.createElement(scheduleUi.default,{defaultMode:"agenda",defaultDate:"2026-06-09",
        value:[{id:"pickup",title:"Package pickup",start:"2026-06-09",end:"2026-06-10",allDay:true}]}));
      if(!ui.schedulerProps || scheduleUi.schedulerProps !== ui.schedulerProps || ui.schedulerProps.hiddenDays.validator([0,1,2,3,4,5,6]))
        throw Error("Scheduler property export or validation mismatch");
      ui.Scheduler.setPropsDefaults({defaultMode:"agenda"});
      if(!renderToString(React.createElement(scheduleUi.default)).includes("c-scheduler__agenda")) throw Error("Scheduler configured default view missing");
      ui.Scheduler.setPropsDefaults({defaultMode:undefined});
      if(scheduleUi.default!==ui.Scheduler || !agendaHtml.includes("Package pickup") || !agendaHtml.includes("c-scheduler__agenda-day"))
        throw Error("Scheduler component entry or agenda SSR mismatch");
      const rtlSchedule = renderToString(React.createElement(ui.ConfigProvider, {dir:"rtl"},
        React.createElement(scheduleUi.default, {defaultMode:"day", showSidebar:false})));
      if (!rtlSchedule.includes('style="direction:rtl"') || !rtlSchedule.includes('dir="rtl"'))
        throw Error("Scheduler ConfigProvider direction missing from SSR");
      const anchoredSchedule = renderToString(React.createElement(scheduleUi.default, {
        defaultMode: "resource-timeline", defaultDate: "2026-09-09", showSidebar: false,
        resources: Array.from({length: 40}, (_, index) => ({id: String(index), label: "Dock " + index})),
        virtualListProps: {height: 80, estimatedSize: 40, buffer: 1},
      }));
      if (!anchoredSchedule.includes("overflow-anchor:none") || !anchoredSchedule.includes('data-scheduler-entry="resource:0"') ||
          anchoredSchedule.includes('data-scheduler-entry="resource:39"'))
        throw Error("Scheduler virtual resource anchor SSR missing");
      let scheduleCalls=0;
      function RemoteRoster(){
        const source=ui.useSchedulerDataSource({range:{start:new Date(0),end:new Date(60_000)},requestEvents:()=>{scheduleCalls++;return [];}});
        return React.createElement("output",null,source.events.length);
      }
      if(ui.layoutSchedulerEvents!==schedule.layoutSchedulerEvents || renderToString(React.createElement(RemoteRoster))!=="<output>0</output>" || scheduleCalls)
        throw Error("Scheduler core identity or remote data source SSR mismatch");
      const early={id:"night",title:"Night",start:"2026-09-08T23:30:00",end:"2026-09-09T09:30:00"};
      const late={id:"morning",title:"Morning",start:"2026-09-09T09:00:00",end:"2026-09-09T10:00:00"};
      const shifts=schedule.layoutSchedulerEvents([early,late],schedule.schedulerDate("2026-09-09"),8,20);
      if(shifts.length!==2 || shifts[0].start!==480 || shifts[0].columns!==2 || shifts[1].column===shifts[0].column)
        throw Error("Scheduler core packed cross-day layout mismatch");
      const maps=await load(${JSON.stringify(pkg.name + "/map")});
      const mapHtml=renderToString(React.createElement(ui.Map,{value:{address:"Warehouse"}}));
      if(maps.default!==ui.Map || ui.Map.Select!==maps.MapSelect || !mapHtml.includes("Warehouse") ||
        !mapHtml.includes("Map SDK unavailable")) throw Error("Map standalone entry or SSR mismatch");
      if (ui.mapProps !== maps.mapProps || ui.mapSelectProps !== maps.mapSelectProps)
        throw Error("Map property metadata missing from package entries");
      ui.Map.setPropsDefaults({showMapTips:false});
      ui.MapSelect.setPropsDefaults({disabled:true});
      const configuredMap=renderToString(React.createElement(maps.default,{value:{}}));
      const configuredSelector=renderToString(React.createElement(maps.MapSelect,{value:{}}));
      if(configuredMap.includes("map-tips") || !configuredSelector.includes('aria-disabled="true"'))
        throw Error("Map configured defaults missing in SSR");
      ui.Map.setPropsDefaults({showMapTips:undefined});
      ui.MapSelect.setPropsDefaults({disabled:undefined});
      const nav = await load(${JSON.stringify(pkg.name + "/nav-menu")});
      const namedHtml=renderToString(React.createElement(ui.NavMenu,{defaultActiveItem:"home"},
        React.createElement(nav.NavMenuItem,{name:"home",label:"Home"})));
      if(ui.NavMenu.Item!==nav.NavMenuItem || ui.NavMenuItem!==nav.NavMenuItem ||
        !namedHtml.includes("c-nav-menu--active") || !namedHtml.includes(">Home<")) throw Error("NavMenu.Item packed identity or SSR mismatch");
      const navHtml=renderToString(React.createElement(ui.NavMenu,{defaultValue:0,options:[
        {key:"mail",label:"Mail",children:[{key:0,label:"Inbox"}]},
      ]}));
      if(nav.default!==ui.NavMenu || nav.navMenuProps.mode.default!=="vertical" || !navHtml.includes('aria-current="page"') ||
          !navHtml.includes('aria-expanded="true"') || !navHtml.includes(">Inbox<")) throw Error("NavMenu packed entry or SSR mismatch");
      const upload = await load(${JSON.stringify(pkg.name + "/upload")});
      const uploadMarkup = renderToString(React.createElement(upload.default,{capture:"environment",defaultValue:[
        {uid:"v",name:"clip.mp4",url:"/clip.mp4",status:"success",percent:100,duration:65},
      ]}));
      if (upload.default!==ui.Upload || upload.useUploader!==ui.useUploader || upload.uploadProps.resolveType.default!=="object-url" || !uploadMarkup.includes("clip.mp4") ||
          !uploadMarkup.includes("01:05") || !uploadMarkup.includes('capture="environment"')) throw Error("Upload packed entry or SSR mismatch");
      const attachmentCard=renderToString(React.createElement(upload.default,{
        listType:"picture",showDownloadButton:true,value:[{uid:"photo",name:"Photo",type:"image/png",
          url:"/full.png",thumbnailUrl:"/small.png",status:"success",percent:100}],
      }));
      if(!attachmentCard.includes('src="/small.png"') || !attachmentCard.includes('href="/full.png"'))
        throw Error("Upload must render the thumbnail and download the original attachment");
      const uploadEditorMarkup=renderToString(React.createElement(upload.default,{
        editMode:"click",defaultValue:[{uid:"b",name:"budget.pdf",status:"success",percent:100}],
      }));
      if (!uploadEditorMarkup.includes('aria-haspopup="dialog"') || !uploadEditorMarkup.includes("budget.pdf")
        || uploadEditorMarkup.includes('type="file"')) throw Error("Upload editor SSR mismatch");
      const treeSelectEntry = await load(${JSON.stringify(pkg.name + "/tree-select")});
      const treeSelectMarkup = renderToString(React.createElement(treeSelectEntry.default, {
        data:[{value:0,label:"Depot zero"}], defaultValue:0, readPretty:true,
      }));
      if (treeSelectEntry.default !== ui.TreeSelect || treeSelectEntry._TreeSelectComponent !== ui.TreeSelect ||
          treeSelectEntry.treeSelectProps !== ui.treeSelectProps || !treeSelectMarkup.includes("Depot zero"))
        throw Error("TreeSelect packed entry or SSR mismatch");
      const treeEntry = await load(${JSON.stringify(pkg.name + "/tree")});
      const treeMarkup = renderToString(React.createElement(treeEntry.default,{checkable:true,checkStrictly:true,halfCheckedValues:[0],defaultExpandAll:true,data:[{value:0,label:"Parent",children:[{value:"0",label:"Child"}]}]}));
      if (treeEntry.default !== ui.Tree || treeEntry.treeProps !== ui.treeProps || treeEntry.treeProps.defaultExpandAll.default !== true || !treeMarkup.includes('role="tree"') || !treeMarkup.includes('aria-checked="mixed"') || !treeMarkup.includes('aria-level="2"') || !treeMarkup.includes('Child')) throw Error("Tree packed entry or SSR");
      const prefixedTree = renderToString(React.createElement(ui.ConfigProvider, {prefixCls:"catalog"},
        React.createElement(treeEntry.default, {showLine:true, draggable:true, data:[{value:1, children:[{value:2}]}]})));
      for (const cls of ["catalog-tree-node-list", "catalog-tree-node-minus-icon", "catalog-tree-node-title-draggable"]) {
        if (!prefixedTree.includes(cls)) throw Error("Missing configured Tree class " + cls);
      }
      const timeEntry = await load(${JSON.stringify(pkg.name + "/time")});
      const rangeEntry = await load(${JSON.stringify(pkg.name + "/time-range")});
      const timeField = renderToString(React.createElement(timeEntry.default,{format:"HH:mm",defaultValue:"13:30"}));
      const prefixedRange = renderToString(React.createElement(ui.ConfigProvider, { prefixCls: "custom" },
        React.createElement(rangeEntry.TimeRangePicker, { format: "HH:mm", defaultValue: ["09:00", "18:30"] })));
      if (!prefixedRange.includes("custom-timepicker-column") || !prefixedRange.includes("custom-timepicker-footer-btn-wrapper"))
        throw new Error("Packed time range panel does not use the configured prefix");
      const endpointPanel = renderToString(React.createElement(rangeEntry.TimeRangePicker,{rangeGrouping:"endpoint",format:"HH:mm",defaultValue:["09:00","18:30"]}));
      if((endpointPanel.match(/role="listbox"/g) ?? []).length !== 2 || !endpointPanel.includes('aria-pressed="true"') ||
        rangeEntry.timeRangeProps.rangeGrouping.default !== "part" || rangeEntry.timeRangePickerProps.rangeGrouping.default !== "part")
        throw Error("Time range endpoint grouping SSR or defaults");
      const rangeField = renderToString(React.createElement(rangeEntry.default,{format:"HH:mm",defaultValue:["13:00","18:00"]}));
      if(timeEntry.default!==ui.Time || rangeEntry.default!==ui.TimeRange || ui.Time.Picker!==timeEntry.TimePicker || ui.TimeRange.Picker!==rangeEntry.TimeRangePicker ||
        timeEntry.timeProps!==ui.timeProps || rangeEntry.timeRangePickerProps!==ui.timeRangePickerProps || !timeField.includes('value="13:30"') || !rangeField.includes('value="18:00"'))
        throw Error("Time field packed entries or SSR");
      const cascaderEntry=await load(${JSON.stringify(pkg.name + "/cascader")});
      const cascaderOptions=[{value:"east",label:"East",children:[{value:"port",label:"Port"}]}];
      const cascaderMarkup=renderToString(React.createElement(cascaderEntry.default,{options:cascaderOptions,defaultValue:"port"}));
      const panelMarkup=renderToString(React.createElement(cascaderEntry.CascaderPanel,{options:cascaderOptions}));
      if(cascaderEntry.default!==ui.Cascader || ui.Cascader.CascaderPanel!==ui.CascaderPanel || !cascaderMarkup.includes("East / Port") || !panelMarkup.includes('role="menuitem"'))throw Error("Cascader packed entries or SSR");
      if(cascaderEntry._CascaderComponent!==ui.Cascader || cascaderEntry._CascaderPanelComponent!==ui.CascaderPanel ||
        cascaderEntry.cascaderProps!==ui.cascaderProps || cascaderEntry.cascaderPanelProps!==ui.cascaderPanelProps ||
        ui.cascaderProps.defaultValue.default({pathMode:true})!==undefined || !ui.cascaderProps.filterable.default({multiple:true}))
        throw Error("Cascader aliases or prop defaults missing from packed entry");
      const transferEntry=await load(${JSON.stringify(pkg.name + "/transfer")});
      const transferHtml=renderToString(React.createElement(transferEntry.default,{data:[{value:"a",label:"Sales"}],defaultValue:[{value:"offline",label:"Retained report"}]}));
      if(transferEntry.default!==ui.Transfer || transferEntry.transferProps!==ui.transferProps || !transferHtml.includes("Retained report") || !transferHtml.includes("Sales"))throw Error("Transfer packed exports or SSR");
      const draggableTransfer = renderToString(React.createElement(ui.ConfigProvider, {prefixCls:"reports"},
        React.createElement(transferEntry.Transfer, {virtualScroll:true, targetDraggable:true,
          defaultValue:[{value:1}], data:Array.from({length:300}, (_, value) => ({value, label:"Report "+value}))})));
      if (!draggableTransfer.includes("reports-virtual-list") || !draggableTransfer.includes("reports-transfer-view-draggable-list") ||
          !draggableTransfer.includes("reports-transfer-list-item-drag-handle") || draggableTransfer.includes("Report 299"))
        throw Error("Transfer packed source virtualization and draggable target SSR");
      const mentionEntry = await load(${JSON.stringify(pkg.name + "/mention")});
      const mentionMarkup = renderToString(React.createElement(mentionEntry.default,{defaultValue:"@[42]",atomic:true}));
      if (mentionEntry.default !== ui.Mention || mentionEntry.mentionProps !== ui.mentionProps || mentionEntry.mentionProps.prefix.default !== "@" || !mentionMarkup.includes('value="@42"')) throw Error("Mention packed entry or SSR");
      const autoCompleteEntry = await load(${JSON.stringify(pkg.name + "/auto-complete")});
      const autoCompleteMarkup = renderToString(React.createElement(autoCompleteEntry.default,{defaultValue:"Harbor",options:["Harbor"]}));
      if (autoCompleteEntry.autoCompleteProps !== ui.autoCompleteProps || ui.autoCompleteProps.searchDelay.default !== 250 || autoCompleteEntry._AutoCompleteComponent !== ui.AutoComplete || autoCompleteEntry.default !== ui.AutoComplete || !autoCompleteMarkup.includes('role="combobox"') || !autoCompleteMarkup.includes('value="Harbor"')) throw Error("AutoComplete packed entry");
      const selectEntry = await load(${JSON.stringify(pkg.name + "/select")});
      const selectMarkup = renderToString(React.createElement(selectEntry.default,{defaultValue:"Harbor",options:["Harbor"],"aria-label":"Stop"}));
      if (selectEntry.selectProps !== ui.selectProps || !selectEntry.selectProps.clearable.default || selectEntry.default !== ui.Select || selectEntry.default.Option !== ui.Option || selectEntry.default.OptGroup !== ui.Optgroup ||
          !selectMarkup.includes('role="combobox"') || !selectMarkup.includes('value="Harbor"'))
        throw new Error("Select entry or server rendering failed");
      const searchEntry = await load(${JSON.stringify(pkg.name + "/search")});
      const searchMarkup = renderToString(React.createElement(searchEntry.default,{label:"Tickets",defaultValue:"Login failed"}));
      if (searchEntry.searchProps !== ui.searchProps || searchEntry.searchProps.maxSearchHistoryCount.default !== 5 || searchEntry.default !== ui.Search || searchEntry.Search !== searchEntry._SearchComponent ||
          !searchMarkup.includes('aria-label="Tickets"') || !searchMarkup.includes('value="Login failed"'))
        throw new Error("Search entry or server rendering failed");
      const inputTag = await load(${JSON.stringify(pkg.name + "/input-tag")});
      const tagProps = inputTag.inputTagProps;
      if (!["xs", "sm", "md", "lg", "xl"].every(tagProps.size.validator) || tagProps.size.validator("medium") ||
          !["filled", "outline", "standard"].every(tagProps.variant.validator) || tagProps.variant.validator("text") ||
          tagProps.loadingMode.default !== "default" || !["default", "line"].every(tagProps.loadingMode.validator) ||
          tagProps.loadingMode.validator("spinner")) throw new Error("InputTag appearance property contract failed");
      const tagMarkup = renderToString(React.createElement(inputTag.default, { defaultValue:["Paris"], "aria-label":"Cities" }));
      if (inputTag.inputTagProps !== ui.inputTagProps || inputTag.inputTagProps.searchDelay.default !== 250 || inputTag.default !== ui.InputTag || !tagMarkup.includes(">Paris<") || !tagMarkup.includes('aria-label="Cities"'))
        throw new Error("InputTag export or SSR failed");
      const inputNumber = await load(${JSON.stringify(pkg.name + "/input-number")});
      const numberProps = inputNumber.inputNumberProps;
      if (!["embed", "button", "input"].every(numberProps.mode.validator) || numberProps.mode.validator("inline") ||
          !["change", "input"].every(numberProps.modelEvent.validator) || numberProps.modelEvent.validator("blur") ||
          !["xs", "sm", "md", "lg", "xl"].every(numberProps.size.validator) || numberProps.size.validator("small") ||
          !["filled", "outline", "standard"].every(numberProps.variant.validator) || numberProps.variant.validator("solid") ||
          numberProps.loadingMode.default !== "default" || !["default","line"].every(numberProps.loadingMode.validator) ||
          numberProps.loadingMode.validator("bar")) throw new Error("InputNumber property validation failed");
      const numberButtonMarkup = renderToString(React.createElement(inputNumber.default, {mode:"button"}));
      if (!numberButtonMarkup.includes('d="M5 24h38M24 5v38"') || !numberButtonMarkup.includes('d="M5 24h38"')) throw new Error("InputNumber step icons missing");
      if (inputNumber.default !== ui.InputNumber || inputNumber.inputNumberProps !== ui.inputNumberProps || !renderToString(React.createElement(inputNumber.default, { defaultValue: 7 })).includes('aria-valuenow="7"'))
        throw new Error("InputNumber export or SSR failed");
      const slider = await load(${JSON.stringify(pkg.name + "/slider")});
      const labeledSlider = renderToString(React.createElement(ui.Form.Item, {label:"Budget", htmlFor:"budget"},
        React.createElement(slider.default, {id:"budget", range:true, ariaLabel:["Minimum", "Maximum"]})));
      const budgetGroup = labeledSlider.match(/<div[^>]*id="budget"[^>]*>/)?.[0];
      const budgetLabel = budgetGroup?.match(/aria-labelledby="([^"]+)"/)?.[1];
      if (!budgetGroup?.includes('role="group"') || !budgetLabel || !labeledSlider.includes('id="' + budgetLabel + '"') ||
          !labeledSlider.includes('aria-label="Minimum"') || !labeledSlider.includes('aria-label="Maximum"'))
        throw new Error("Packed Slider range group or thumb name mismatch");
      const rtlRange = renderToString(React.createElement(ui.ConfigProvider, {dir:"rtl"},
        React.createElement(slider.default, {range:true, value:[20,60]})));
      if (!rtlRange.includes('style="left:40%;width:40%"') || !rtlRange.includes('style="left:80%"'))
        throw new Error("Packed Slider SSR range positions did not inherit RTL");
      if (slider.default !== ui.Slider || slider.sliderProps !== ui.sliderProps || !renderToString(React.createElement(slider.default, { defaultValue: 25 })).includes('aria-valuenow="25"'))
        throw new Error("Slider export or SSR failed");
      const textarea = await load(${JSON.stringify(pkg.name + "/textarea")});
      if (textarea.default !== ui.Textarea || !renderToString(React.createElement(textarea.default, { defaultValue: "Instructions" })).includes(">Instructions</textarea>"))
        throw new Error("Textarea export or SSR failed");
      const watermark = await load(${JSON.stringify(pkg.name + "/watermark")});
      if (watermark.default !== ui.Watermark || watermark.watermarkProps !== ui.watermarkProps)
        throw new Error("Watermark exports differ across entries");
      ui.Watermark.setPropsDefaults({rotate: 35, grayscale: true});
      watermark.default.setPropsDefaults({rotate: undefined, grayscale: undefined});
      const watermarked = renderToString(React.createElement(watermark.default, {content:"Draft"}, "Shipment"));
      if (!watermarked.includes("Shipment") || watermarked.includes("data:image"))
        throw new Error("Watermark SSR failed");
      const steps = await load(${JSON.stringify(pkg.name + "/steps")});
      if (ui.Steps !== steps.default || steps.default.Step !== ui.Step)
        throw new Error("Steps component identities differ across entries");
      const stepMarkup = renderToString(React.createElement(ui.Steps, {modelValue:2},
        React.createElement(steps.Step,{title:"Packing"}),React.createElement(ui.Steps.Step,{title:"Shipped"})));
      if (!stepMarkup.includes('aria-current="step"') || !stepMarkup.includes('data-step-index="2"') || !stepMarkup.includes("Shipped"))
        throw new Error("Packed Steps SSR failed");
      const splitEntry = await load(${JSON.stringify(pkg.name + "/split")});
      const panesMarkup = renderToString(React.createElement(splitEntry.default,{first:"Outline",second:"Chapter",size:0.3,ariaLabel:"Column size"}));
      if (splitEntry.Split!==ui.Split || !panesMarkup.includes('aria-valuenow="30"') || !panesMarkup.includes("Chapter") || !panesMarkup.includes('aria-label="Column size"')) throw new Error("Split packed SSR mismatch");
      const scopedLayout = renderToString(React.createElement(ui.ConfigProvider, {prefixCls:"orders"},
        React.createElement(steps.default, null, React.createElement(steps.Step, {title:"Packing"})),
        React.createElement(splitEntry.default, {first:"Outline",second:"Contents"})));
      for (const cls of ["orders-steps-item-title", "orders-split-trigger", "orders-split-pane-second"]) {
        if (!scopedLayout.includes(cls)) throw new Error("Packed layout prefix missing: " + cls);
      }
      const layoutEntry = await load(${JSON.stringify(pkg.name + "/layout")});
      const resizeEntry = await load(${JSON.stringify(pkg.name + "/resize-box")});
      const layoutMarkup = renderToString(React.createElement(layoutEntry.default,{hasSider:true}, React.createElement(layoutEntry.Layout.Sider,{resizeDirections:["right"],collapsible:true})));
      if(layoutEntry.Layout.Sider!==ui.LayoutSider || !layoutMarkup.includes("c-layout-has-sider") || !layoutMarkup.includes('role="spinbutton"') || !layoutMarkup.includes('aria-expanded="true"') || resizeEntry.ResizeBox!==ui.ResizeBox) throw new Error("Layout/ResizeBox packed SSR mismatch");
      const brandedLayout = renderToString(React.createElement(ui.ConfigProvider,{prefixCls:"desk"},
        React.createElement(layoutEntry.default,{hasSider:true,scrollable:true},
          React.createElement(layoutEntry.Layout.Header,{bordered:true},"Orders"),
          React.createElement(layoutEntry.Layout.Sider,{collapsible:true,resizeDirections:["right"]}),
          React.createElement(layoutEntry.Layout.Content,{scrollable:true},"Shipments"),
          React.createElement(layoutEntry.Layout.Footer,{bordered:true},"Total"))));
      for (const expected of ["desk-layout-has-sider","desk-layout-header","desk-layout-sider__viewport","desk-layout-sider-trigger",
        "desk-resizebox-direction-right","desk-layout-content","desk-layout-footer","c-layout--scrollable","c-layout-header--bordered","c-layout-footer--bordered"]) {
        if (!brandedLayout.includes(expected)) throw new Error("Missing packed Layout class: " + expected);
      }
      const gallery = await load(${JSON.stringify(pkg.name + "/image")});
      gallery.ImagePreviewAction.setPropsDefaults({name: "Zoom", disabled: true});
      try {
        const actionMarkup = props => renderToString(React.createElement(ui.ImagePreviewAction, props));
        if (!actionMarkup({}).includes('aria-label="Zoom"') || !actionMarkup({}).includes('disabled=""') ||
            actionMarkup({disabled:false}).includes('disabled=""')) throw Error("Packed image action defaults failed");
      } finally {
        ui.ImagePreviewAction.setPropsDefaults({name: undefined, disabled: undefined});
      }
      if (renderToString(React.createElement(gallery.ImagePreviewAction)).includes('aria-label="Zoom"')) throw Error("Packed image action reset failed");

      if (gallery.Image.PreviewGroup !== gallery.ImagePreviewGroup || gallery.Image.Preview !== gallery.ImagePreview ||
          gallery.Image.preview !== gallery.ImagePreviewFn || gallery.imagePreview !== gallery.previewImage ||
          gallery._ImagePreviewActionComponent !== gallery.ImagePreviewAction || gallery.previewImage("ssr") !== undefined)
        throw new Error("Image family exports or server service contract failed");
      if (gallery.imagePreviewProps.minScale.default !== 0.5 || gallery.imagePreviewProps.scaleStep.validator(NaN) ||
          gallery.imagePreviewGroupProps.value.default !== undefined || "src" in gallery.imagePreviewGroupProps)
        throw new Error("Image metadata mismatch");
      const galleryMarkup = renderToString(React.createElement(gallery.ImagePreviewGroup, {
        images:["a","b"],loop:true,defaultOpen:true,popupContainer:false,
        previewedImgProps:{alt:"Route map",className:"route-art"}
      }));
      if (!galleryMarkup.includes("data-image-preview-track") || (galleryMarkup.match(/data-image-preview-slide/g) ?? []).length !== 6 ||
          (galleryMarkup.match(/alt="Route map"/g) ?? []).length !== 6 || !galleryMarkup.includes("route-art"))
        throw new Error("Inline image group SSR failed");
      const overlay = await load(${JSON.stringify(pkg.name + "/overlay")});
      const inlineLayer = renderToString(React.createElement(overlay.Overlay,{defaultOpen:true,popupContainer:false},"inline layer"));
      const portalLayer = renderToString(React.createElement(overlay.default,{defaultOpen:true},"portal layer"));
      if(overlay.default !== ui.Overlay || !inlineLayer.includes("inline layer") || !inlineLayer.includes("z-index:2000") || portalLayer.includes("portal layer")) throw new Error("Overlay SSR contract failed");
      const hover = await load(${JSON.stringify(pkg.name + "/hover")});
      if(hover.default.Overlay !== ui.HoverOverlay || hover.default!==ui.Hover) throw new Error("Hover entry identity mismatch");
      const hovered = renderToString(React.createElement(hover.Hover,{value:{color:"red"},children:ref=>React.createElement("button",{ref},React.createElement(hover.HoverOverlay,{focusing:true}))}));
      if(!hovered.includes("hover-overlay--focusing") || hovered.includes("color:red")) throw new Error("Hover SSR failed");
      const ripple = await load(${JSON.stringify(pkg.name + "/ripple")});
      const rippleHost = renderToString(React.createElement(ripple.default, {children:ref=>React.createElement("button",{ref},"Confirm")}));
      if (rippleHost!=="<button>Confirm</button>" || ripple.default!==ui.Ripple || typeof ripple.useRippleRef!=="function") throw new Error("Ripple SSR or subpath failed");
      const config = await load(${JSON.stringify(pkg.name + "/context")});
      if(config.default !== ui.Context || config.default !== ui._ContextComponent) throw new Error("Public context identity mismatch");
      const saved = config.default.zIndex;
      config.default.zIndex = 8300;
      if(ui.Context.zIndex !== 8300) throw new Error("Public context mutation was lost");
      config.default.zIndex = saved;
      const registry = {IconDelivery:()=>React.createElement("b",null,"glyph")};
      const registered = renderToString(React.createElement(ui.IconProvider,{icons:registry},React.createElement(icon.default,{name:"delivery"}),React.createElement(rate.default,{value:1,count:1,icon:"delivery"})));
      if (registered.split("<b>glyph</b>").length!==3) throw new Error("Packed Icon and Rate registry mismatch");
      const ratingPair = renderToString(React.createElement(ui.Form.Item, {label:"Delivery", htmlFor:"speed"},
        React.createElement(rate.default, {id:"speed"}), React.createElement(rate.default, {id:"handling"})));
      const ratingTags = ratingPair.match(/<div[^>]*role="slider"[^>]*>/g) ?? [];
      const labelId = ratingTags[0]?.match(/aria-labelledby="([^"]+)"/)?.[1];
      if (ratingTags.length !== 2 || !labelId || !ratingPair.includes('id="' + labelId + '"') ||
          !ratingPair.includes('for="speed"') || ratingTags[1].includes("aria-labelledby"))
        throw new Error("Packed Rate form label target mismatch");
      const score = renderToString(React.createElement(rate.default,{value:2.5,allowHalf:true,ariaLabel:"Rating"}));
      if (!score.includes('aria-valuenow="2.5"') || !score.includes('aria-label="Rating"') || !score.includes("rate__content-half") || !score.includes("<svg")) throw new Error("Rate half-star SSR failed");
      const rtlScore = renderToString(React.createElement(ui.ConfigProvider, {dir:"rtl"},
        React.createElement(rate.default, {value:2.5, allowHalf:true})));
      if (rtlScore.split("transform:scaleX(-1)").length !== 2 || score.includes("scaleX(-1)"))
        throw new Error("Packed Rate half-star does not follow the provider direction");
      const radio = await load(${JSON.stringify(pkg.name + "/radio")});
      const speed = renderToString(React.createElement(radio.default.Group,{name:"speed",value:false},React.createElement((await load(${JSON.stringify(pkg.name)})).Radio,{value:false},"Delivery")));
      if (!speed.includes('role="radiogroup"') || !speed.includes('name="speed"') || !speed.includes(' checked=""')) throw new Error("Radio mixed entry SSR failed");
      const checkbox = await load(${JSON.stringify(pkg.name + "/checkbox")});
      const groupMarkup = renderToString(React.createElement(checkbox.Checkbox.Group,{value:[2],name:"orders"},
        React.createElement((await load(${JSON.stringify(pkg.name)})).Checkbox,{value:2},"Express")));
      if (!groupMarkup.includes('name="orders"') || !groupMarkup.includes(' checked=""') || !groupMarkup.includes('Express')) throw new Error("Checkbox mixed entry SSR failed");
      const oldPretty = checkbox.checkboxProps.readPretty;
      try {
        checkbox.Checkbox.setPropsDefaults({readPretty:true});
        const configured = renderToString(React.createElement((await load(${JSON.stringify(pkg.name)})).Checkbox,{checked:true}));
        if (!configured.includes(">✓<") || configured.includes('type="checkbox"')) throw new Error("Checkbox configured defaults across entries failed");
      } finally { checkbox.checkboxProps.readPretty = oldPretty; }
      const reading = renderToString(React.createElement(checkbox.CheckboxGroup,{readPretty:true,value:[2],options:[{value:2,label:"Express"}]}));
      const editing = renderToString(React.createElement(checkbox.Checkbox,{editMode:"click",checked:true,"aria-label":"Express"}));
      if (!reading.includes(">Express<") || reading.includes('type="checkbox"') || !editing.includes('aria-haspopup="dialog"')) throw new Error("Checkbox presentation SSR failed");
      const ellipsis = await load(${JSON.stringify(pkg.name + "/ellipsis")});
      const clipped = renderToString(React.createElement(ellipsis.default,{expandTrigger:"click",lineClamp:"2.8",tooltip:false},"Delivery"));
      if (!clipped.includes("line-clamp:2") || !clipped.includes('aria-expanded="false"') || !clipped.includes("Delivery")) throw new Error("Ellipsis SSR failed");
      const brandedClip = renderToString(React.createElement(ui.ConfigProvider,{prefixCls:"desk"},
        React.createElement(ellipsis.default,{lineClamp:2,expandTrigger:"click"},"Delivery")));
      const brandedTooltip = renderToString(React.createElement(ui.ConfigProvider,{prefixCls:"desk"},
        React.createElement(ellipsis.default,{lineClamp:2,expandTrigger:"click",tooltip:{defaultOpen:true,popupContainer:false}},"Delivery")));
      if (!brandedClip.includes("desk-ellipsis--clamp") || brandedClip.includes("c-ellipsis") ||
          !brandedTooltip.includes("desk-tooltip") || brandedTooltip.includes("c-tooltip")) throw new Error("Ellipsis and Tooltip package namespace mismatch");
      const collapse = await load(${JSON.stringify(pkg.name + "/collapse")});
      const validHeading = collapse.collapseItemProps.headingLevel.validator;
      const validPosition = collapse.collapseProps.expandIconPosition.validator;
      if (![1, 2, 3, 4, 5, 6].every(validHeading) || [0, 7, 2.5, "2"].some(validHeading)) throw new Error("CollapseItem heading level contract failed");
      if (!["left", "right"].every(validPosition) || validPosition("center")) throw new Error("Collapse icon position contract failed");
      const rootLibrary = await load(${JSON.stringify(pkg.name)});
      if (rootLibrary.Collapse.Item !== collapse.CollapseItem) throw new Error("Collapse root and subpath must share their context");
      const panels = renderToString(React.createElement(collapse.default, {defaultValue:[1]}, React.createElement(collapse.CollapseItem, {name:1,title:"Delivery"}, "Three days")));
      if (collapse.default.Item !== collapse.CollapseItem || !panels.includes('aria-expanded="true"') || !panels.includes("Three days")) throw new Error("Collapse SSR failed");
      const affix = await load(${JSON.stringify(pkg.name + "/affix")});
      const sticky = renderToString(React.createElement(affix.default, {cssMode:true, offsetBottom:"1rem"}, "Orders"));
      if (!sticky.includes("bottom:1rem") || !sticky.includes("--css-mode") || !sticky.includes("Orders")) throw new Error("Affix SSR failed");
      const infinite = await load(${JSON.stringify(pkg.name + "/infinite-scroll")});
      const feed = renderToString(React.createElement(infinite.default, {status:"finished", finished:"Complete"}, "Updates"));
      if (!feed.includes('role="status"') || !feed.includes("Complete") || !feed.includes("Updates")) throw new Error("InfiniteScroll SSR failed");
      const palettes = await load(${JSON.stringify(pkg.name + "/themes")});
      if (palettes.default !== palettes.Themes || palettes.Themes.default.dark['--c-color-scheme'] !== 'dark') throw new Error("Themes export mismatch");
      for (const [path, family, mode] of [["dark", "default", "dark"]]) {
        const palette = await load(${JSON.stringify(pkg.name + "/themes/")} + path);
        if (palette.default !== palettes.Themes[family][mode]) throw new Error("Theme subpath mismatch: " + path);
      }
      const themeModule = await load(${JSON.stringify(pkg.name + "/theme-provider")});
      const themeMarkup = renderToString(React.createElement(themeModule.default, {theme: "dark", tag: "section"}, "Preview"));
      if (!themeMarkup.includes('data-c-theme="dark"') || !themeMarkup.startsWith("<section")) throw new Error("ThemeProvider SSR failed");
      ui.ThemeProvider.setPropsDefaults({styleVars: () => ({"--c-provider-check": "11px"})});
      try {
        const renderProvider = (props) => renderToString(React.createElement(themeModule.default, props));
        if (!renderProvider({}).includes("--c-provider-check:11px") ||
            !renderProvider({styleVars: {"--c-provider-check": "12px"}}).includes("--c-provider-check:12px") ||
            renderProvider({styleVars: null}).includes("--c-provider-check")) throw new Error("ThemeProvider CSS variable factory mismatch");
      } finally {
        ui.ThemeProvider.setPropsDefaults({styleVars: undefined});
      }
      const backTop = await load(${JSON.stringify(pkg.name + "/back-top")});
      const backButton = React.createElement(backTop.default, {ariaLabel: "First update", popupContainer:false, elevation:Infinity});
      const backMarkup = renderToString(React.createElement(ui.ConfigProvider, {prefixCls:"desk"}, backButton));
      if (!['aria-label="First update"', 'display:none', 'desk-back-top--inline', 'desk-elevation--2'].every(text => backMarkup.includes(text))) throw new Error("BackTop SSR failed");
      const section = await load(${JSON.stringify(pkg.name + "/section")});
      const { size, headingLevel } = section.sectionProps;
      if (ui.sectionProps !== section.sectionProps ||
          !["xs", "sm", "md", "lg", "xl"].every(size.validator) || size.validator("wide") ||
          ![1, 2, 3, 4, 5, 6].every(headingLevel.validator) ||
          [0, 7, 2.5, "4"].some(headingLevel.validator))
        throw new Error("Section size or heading level metadata mismatch");
      for (const [path, definitions] of [
        ["auto-complete", ["autoCompleteProps"]],
        ["back-top", ["backTopProps"]],
        ["cascader", ["cascaderProps"]],
        ["checkbox", ["checkboxGroupProps", "checkboxProps"]],
        ["color", ["colorProps"]],
        ["dialog", ["dialogProps"]],
        ["drawer", ["drawerProps"]],
        ["image", ["imagePreviewGroupProps", "imagePreviewProps", "imageProps"]],
        ["input", ["inputPasswordProps", "inputProps"]],
        ["input-number", ["inputNumberProps"]],
        ["input-tag", ["inputTagProps"]],
        ["mention", ["mentionProps"]],
        ["menu", ["menuProps"]],
        ["message", ["messageProps"]],
        ["nav-menu", ["navMenuItemProps", "navMenuProps"]],
        ["overlay", ["overlayProps"]],
        ["popconfirm", ["popconfirmProps"]],
        ["radio", ["radioGroupProps", "radioProps"]],
        ["rate", ["rateProps"]],
        ["select", ["selectProps"]],
        ["slider", ["sliderProps"]],
        ["split-button", ["splitButtonProps"]],
        ["textarea", ["textareaProps"]],
        ["time", ["timeProps"]],
        ["time-range", ["timeRangeProps"]],
        ["transfer", ["transferProps"]],
        ["tree-select", ["treeSelectProps"]],
        ["upload", ["uploadProps"]],
        ["verification-code", ["verificationCodeProps"]],
      ]) {
        const entry = await load(${JSON.stringify(pkg.name + "/")} + path);
        for (const definition of definitions) {
          const container = entry[definition].popupContainer;
          if (container.default !== undefined || !container.validator(false) || !container.validator("#host") ||
              container.validator(true) || container.validator({nodeType:1}) || container.validator(() => null))
            throw new Error(path + " " + definition + " popupContainer metadata mismatch");
        }
      }
      const editModes = ["direct", "click", "dblclick"];
      for (const [subpath, name] of [
        ["auto-complete", "autoCompleteProps"],
        ["cascader", "cascaderProps"],
        ["checkbox", "checkboxGroupProps"],
        ["checkbox", "checkboxProps"],
        ["color", "colorProps"],
        ["input-number", "inputNumberProps"],
        ["input-tag", "inputTagProps"],
        ["mention", "mentionProps"],
        ["radio", "radioGroupProps"],
        ["radio", "radioProps"],
        ["rate", "rateProps"],
        ["search", "searchProps"],
        ["select", "selectProps"],
        ["slider", "sliderProps"],
        ["time", "timeProps"],
        ["time-range", "timeRangeProps"],
        ["transfer", "transferProps"],
        ["tree-select", "treeSelectProps"],
        ["upload", "uploadProps"],
        ["verification-code", "verificationCodeProps"]
      ]) {
        const entry = await load(${JSON.stringify(pkg.name + "/")} + subpath);
        const mode = entry[name].editMode;
        if (mode.type !== String || mode.default !== undefined ||
            ["direct", "click", "dblclick", "popup", "", false].some(value => mode.validator(value) !== editModes.includes(value)))
          throw new Error(subpath + " " + name + " editMode metadata mismatch");
      }
      for (const [path, name] of [["auto-complete", "autoCompleteProps"], ["search", "searchProps"]]) {
        const entry = await load(${JSON.stringify(pkg.name + "/")} + path);
        const props = entry[name];
        if (props.maxLength.default !== 0 || ![0, 2, {length:2}, {length:2, errorOnly:true}].every(props.maxLength.validator) ||
            [-1, Infinity, {}, {length:"2"}, {length:2, errorOnly:1}].some(props.maxLength.validator) ||
            !props.size.validator("xs") || props.size.validator("wide") ||
            !props.variant.validator("standard") || props.variant.validator("compact") ||
            props.variant.default !== (path === "search" ? "outline" : undefined))
          throw new Error(path + " inherited input metadata mismatch");
      }
      for (const props of [ui.checkboxGroupProps, ui.radioGroupProps, ui.sliderProps]) {
        const {orientation} = props;
        if (orientation.default !== "horizontal" || !["horizontal", "vertical"].every(orientation.validator) ||
            ["row", "column", null].some(orientation.validator))
          throw new Error("Orientation prop metadata mismatch");
      }
      for (const {iconSize} of [ui.checkboxProps, ui.radioProps]) {
        if (![12, "0.5rem", "var(--choice-size)"].every(iconSize.validator) ||
            [0, -1, Infinity, "", "compact"].some(iconSize.validator))
          throw new Error("Choice icon size metadata mismatch");
      }
      if (![0, 1, 2].every(ui.checkboxGroupProps.max.validator) ||
          [-1, 1.5, Infinity, "2"].some(ui.checkboxGroupProps.max.validator) ||
          ![true, false, "always"].every(ui.sliderProps.showTooltip.validator) || ui.sliderProps.showTooltip.validator("hover") ||
          !["default", "capsule", "enclosed"].every(ui.radioProps.variant.validator) || ui.radioGroupProps.variant.validator("plain") ||
          !ui.radioGroupProps.size.validator("xs") || ui.radioGroupProps.size.validator("compact"))
        throw new Error("Choice group or slider prop metadata mismatch");
      const sectionMarkup = renderToString(React.createElement(section.default, {id: "ship", title: "Shipping", headingLevel: 2}));
      if (!sectionMarkup.includes('aria-labelledby="ship-title"') || !sectionMarkup.includes('<h2 id="ship-title"')) throw new Error("Section SSR failed");
      const header = await load(${JSON.stringify(pkg.name + "/page-header")});
      const headerMarkup = renderToString(React.createElement(header.default, {title: "Release plan", showBack: true, backButtonAriaLabel: "Back to projects"}));
      if (!headerMarkup.includes('aria-label="Back to projects"') || !headerMarkup.includes("Release plan")) throw new Error("PageHeader SSR failed");
      const prefixedPage = renderToString(React.createElement(ui.ConfigProvider, {prefixCls: "shipping"},
        React.createElement(header.default, {title: "Shipping", showBack: true},
          React.createElement(section.default, {title: "Delivery options"},
            React.createElement(checkbox.default.Group, {options: ["Express"]}),
            React.createElement(radio.default.Group, {options: ["Morning"]})))));
      for (const part of ["page-header__wrapper", "page-header__back-icon", "section__title",
        "checkbox-group", "checkbox__input", "radio-group", "radio__input"]) {
        if (!prefixedPage.includes("shipping-" + part)) throw new Error("Missing scoped class for " + part);
      }
      const split = await load(${JSON.stringify(pkg.name + "/split-button")});
      const splitMarkup = renderToString(React.createElement(split.default, {triggerButtonProps: {"aria-label":"More exports"}}, "Export"));
      if (!splitMarkup.includes('aria-haspopup="menu"') || !splitMarkup.includes('aria-label="More exports"') || !splitMarkup.includes("Export")) throw new Error("SplitButton SSR failed");
      const menu = await load(${JSON.stringify(pkg.name + "/menu")});
      if (menu.default.Option !== menu.MenuOption) throw new Error("Menu.Option export mismatch");
      const menuMarkup = renderToString(React.createElement(menu.Menu, null, React.createElement("button", null, "Actions")));
      if (!menuMarkup.includes('aria-haspopup="menu"') || !menuMarkup.includes("Actions")) throw new Error("Menu SSR failed");
      const timeline = await load(${JSON.stringify(pkg.name + "/timeline")});
      if (timeline.default.Item !== timeline.TimelineItem) throw new Error("Timeline.Item export failed");
      const history = renderToString(React.createElement(timeline.default, {
        pending: "Waiting", pendingContent: false, dot: false, reverse: true,
      }, React.createElement(timeline.TimelineItem, { dot: false }, "Shipped")));
      const emptyTimeline = renderToString(React.createElement(timeline.default, { pendingContent: false }));
      if (!history.includes("timeline-item-dot-solid") || !history.includes("-loading") || emptyTimeline.includes('role="listitem"'))
        throw new Error("Timeline conditional node rendering failed");
      if (!history.includes("timeline-item-last") || !history.includes("Waiting") || !history.includes("Shipped"))
        throw new Error("Timeline SSR failed");
      const groupEntry = await load(${JSON.stringify(pkg.name + "/progress-group")});
      const markup = renderToString(React.createElement(groupEntry.ProgressGroup, {
        ariaLabel:"Capacity", mode:"circle", items:[{value:70}, {value:50}], showText:true
      }));
      if (!markup.includes('stroke-dasharray="30 70"') || !markup.includes('aria-label="Capacity"') ||
          !markup.includes('aria-valuenow="50"') || !markup.includes("100%")) throw new Error("ProgressGroup SSR contract failed");
      const scopedProgress = renderToString(React.createElement(ui.ConfigProvider, {prefixCls: "build"},
        React.createElement(ui.Progress, {mode: "circle", percent: 30, color: {"0%": "blue", "100%": "green"}}),
        React.createElement(groupEntry.ProgressGroup, {items: [{label: "Tests", value: 30}]})));
      for (const cssClass of ["build-progress__circle-bar", "build-progress__gradient-", "build-progress-group__segment", "build-progress-group__legend"]) {
        if (!scopedProgress.includes(cssClass)) throw new Error("Missing scoped progress markup: " + cssClass);
      }
      const { resultProps } = await load(${JSON.stringify(pkg.name + "/result")});
      const root = await load(${JSON.stringify(pkg.name)});
      for (const [subpath, names] of ${JSON.stringify(componentAliases)}) {
        const entry = await load(${JSON.stringify(pkg.name)} + "/" + subpath);
        for (const name of names.split(" ")) {
          const alias = "_" + name + "Component";
          const target = name === "Message" || name === "Notification" ? name + "Component" : name;
          if (!entry[target] || entry[alias] !== entry[target] || root[alias] !== entry[target])
            throw new Error("Component alias mismatch in " + subpath + ": " + alias);
        }
      }
      const skeleton = await load(${JSON.stringify(pkg.name + "/skeleton")});
      if (skeleton.default !== root.Skeleton || skeleton.default.Line !== root.SkeletonLine ||
          skeleton.default.Shape !== root.SkeletonShape || skeleton.skeletonProps !== root.skeletonProps ||
          !renderToString(React.createElement(skeleton.default.Line, {widths:["120"]})).includes("width:120px")) throw new Error("Skeleton package contract failed");
      const space = await load(${JSON.stringify(pkg.name + "/space")});
      if (space.default !== root.Space || space._SpaceComponent !== root.Space ||
          root.spaceProps !== space.spaceProps || !renderToString(React.createElement(space.default, null, "A")).includes("c-space--block")) throw new Error("Space package contract failed");
      const divider = await load(${JSON.stringify(pkg.name + "/divider")});
      if (root.Divider !== divider.default || root._DividerComponent !== divider.default ||
          root.dividerProps !== divider.dividerProps || !renderToString(React.createElement(divider.default,
            {orientation: "vertical", spacing: [3, 7]})).includes("margin-inline-end:7px")) throw new Error("Divider package contract failed");
      const avatars = await load(${JSON.stringify(pkg.name + "/avatar")});
      if (root.avatarProps !== avatars.avatarProps || root.avatarGroupProps !== avatars.avatarGroupProps ||
          !avatars.avatarProps.objectFit.validator("scale-down") || avatars.avatarProps.size.validator(-1) ||
          avatars.avatarGroupProps.maxCount.validator(0.5)) throw new Error("Avatar metadata mismatch");
      root.Avatar.Group.setPropsDefaults({shape:"square", maxCount:1});
      try {
        const markup = renderToString(React.createElement(avatars.AvatarGroup, null,
          React.createElement(avatars.Avatar, {}, "A"), React.createElement(avatars.Avatar, {}, "B")));
        if (!markup.includes("avatar--square") || !markup.includes("+1")) throw new Error("AvatarGroup defaults failed");
      } finally {
        root.Avatar.Group.setPropsDefaults({shape:undefined, maxCount:undefined});
      }
      const triggerMetadataEntry = await load(${JSON.stringify(pkg.name + "/trigger")});
      if (root.triggerProps !== triggerMetadataEntry.triggerProps) throw new Error("Trigger metadata identity mismatch");
      const explicitTip = renderToString(React.createElement(root.Tooltip, {open:true, popupContainer:false, content:"Details",
        renderReference:({bindReference})=>React.createElement("div",null,React.createElement("button",bindReference({"aria-describedby":"original"})))}));
      if (!/aria-describedby="original [^"]+"/.test(explicitTip) || !explicitTip.includes('role="tooltip"')) throw Error("Nested tooltip SSR relationship");
      if (!explicitTip.includes('trigger-placement="top"') || !explicitTip.includes('trigger--placement-top')) throw Error("Tooltip SSR placement missing");
      root.Trigger.setPropsDefaults({ defaultOpen: true, popupContainer: false });
      try {
        const output = renderToString(React.createElement(triggerMetadataEntry.default, { content: "consumer-panel" }, React.createElement("button")));
        if (!output.includes("consumer-panel")) throw new Error("Trigger defaults missing from SSR");
      } finally {
        root.Trigger.setPropsDefaults({ defaultOpen: undefined, popupContainer: undefined });
      }
      const arrowHtml = renderToString(React.createElement(root.Tooltip,
        {open:true, popupContainer:false, content:"Hint", arrowStyle:{width:14, "--arrow-tone":"teal"}},
        React.createElement("button", null, "Item")));
      if (!arrowHtml.includes("width:14px") || !arrowHtml.includes("--arrow-tone:teal"))
        throw new Error("Tooltip SSR must retain arrow lengths and custom properties");
      const tooltipMetadataEntry = await load(${JSON.stringify(pkg.name + "/tooltip")});
      if (root.useTooltip !== tooltipMetadataEntry.useTooltip) throw new Error("Tooltip hook entry mismatch");
      function TruncatedFilename() {
        const hint = root.useTooltip({ ellipsis: true });
        return React.createElement(React.Fragment, null, React.createElement("button", hint.referenceProps, "Filename"), hint.tooltip);
      }
      const attachment = renderToString(React.createElement(TruncatedFilename));
      if (!attachment.includes('class="text-ellipsis"') || attachment.includes('role="tooltip"')) throw new Error("Tooltip hook SSR");
      if (root.tooltipProps !== tooltipMetadataEntry.tooltipProps) throw new Error("Tooltip metadata identity mismatch");
      root.Tooltip.setPropsDefaults({ defaultOpen: true, popupContainer: false });
      try {
        const output = renderToString(React.createElement(tooltipMetadataEntry.default, { content: "consumer-panel" }, React.createElement("button")));
        if (!output.includes("consumer-panel")) throw new Error("Tooltip defaults missing from SSR");
      } finally {
        root.Tooltip.setPropsDefaults({ defaultOpen: undefined, popupContainer: undefined });
      }
      const popoverMetadataEntry = await load(${JSON.stringify(pkg.name + "/popover")});
      if (root.popoverProps !== popoverMetadataEntry.popoverProps) throw new Error("Popover metadata identity mismatch");
      root.Popover.setPropsDefaults({ defaultOpen: true, popupContainer: false });
      try {
        const output = renderToString(React.createElement(popoverMetadataEntry.default, { content: "consumer-panel" }, React.createElement("button")));
        if (!output.includes("consumer-panel")) throw new Error("Popover defaults missing from SSR");
      } finally {
        root.Popover.setPropsDefaults({ defaultOpen: undefined, popupContainer: undefined });
      }
      const switchEntry = await load(${JSON.stringify(pkg.name + "/switch")});
      if (root.switchProps !== switchEntry.switchProps || !root.switchProps.variant.validator("tonal") ||
          root.switchProps.size.validator("xs") || root.switchProps.checkedValue.default !== true)
        throw new Error("Switch metadata differs across package entries");
      root.Switch.setPropsDefaults({ shape: "rounded", variant: "outline", readOnly: true });
      try {
        const markup = renderToString(React.createElement(switchEntry.default, { defaultValue: true }));
        if (!markup.includes("switch--shape-rounded") || !markup.includes("switch--variant-outline") || !markup.includes('aria-readonly="true"') || !markup.includes('aria-checked="true"'))
          throw new Error("Switch configured defaults failed");
      } finally {
        root.Switch.setPropsDefaults({ shape: undefined, variant: undefined, readOnly: undefined });
      }
      const formEntry = await load(${JSON.stringify(pkg.name + "/form")});
      const explicitLabel = renderToString(React.createElement(root.Form.Item, {label:"Delivery",htmlFor:"consumer-input"},
        React.createElement("input",{id:"consumer-input"})));
      if (!/<label[^>]* for="consumer-input"/.test(explicitLabel) || root.formItemProps.htmlFor !== String || "labelAttrs" in root.formItemProps)
        throw Error("FormItem explicit native label target");
      if (!root.formProps.editMode.validator("dblclick") || root.formItemProps.editMode.validator("popup")) throw new Error("Desktop edit modes mismatch");
      if (root.formProps !== formEntry.formProps || root.formItemProps !== formEntry.formItemProps ||
          root.Form.Item !== formEntry.FormItem || root.formProps.layout.default !== "horizontal")
        throw new Error("Form metadata or aliases differ in the packed consumer");
      for (const [status, iconPath, iconName] of [
        ["validating", "loading", "IconLoading"],
        ["warning", "exclamation-circle-fill", "IconExclamationCircleFill"],
        ["success", "check-circle-fill", "IconCheckCircleFill"],
        ["danger", "close-circle-fill", "IconCloseCircleFill"]
      ]) {
        const icon = await load("@cedar-design/icons-react/icon-" + iconPath);
        const feedback = renderToString(React.createElement(root.Form, null,
          React.createElement(root.Form.Item, { feedback: true, validateStatus: status }, React.createElement(root.Input))));
        if (!feedback.includes(renderToString(React.createElement(icon[iconName]))))
          throw new Error("Missing packed Input feedback icon for " + status);
      }
      const referenceIcon = await load("@cedar-design/icons-react/icon-edit");
      const reference = renderToString(React.createElement(root.Input, { editMode: "dblclick", size: "xl", defaultValue: "Saved notes" }));
      if (!reference.includes("c-field-presentation__reference--size-xl") ||
          !reference.includes(renderToString(React.createElement(referenceIcon.IconEdit))))
        throw new Error("Packed field reference size or icon differs from the requested presentation");
      for (const visible of [false, true]) {
        const icon = await load("@cedar-design/icons-react/icon-" + (visible ? "eye-invisible" : "eye"));
        const password = renderToString(React.createElement(root.InputPassword, { visibility: visible }));
        if (!password.includes(renderToString(React.createElement(visible ? icon.IconEyeInvisible : icon.IconEye))))
          throw new Error("Missing packed password visibility icon");
      }
      root.Form.setPropsDefaults({ layout: "inline" });
      root.Form.Item.setPropsDefaults({ htmlFor: "delivery-note", labelComponent: "span", feedback: true });
      try {
        const html = renderToString(React.createElement(formEntry.default, null,
          React.createElement(formEntry.FormItem, { label: "Address", validateStatus: "warning" }, React.createElement(root.Input))));
        if (!html.includes("form-layout-inline") || !html.includes("input-feedback--warning") || !html.includes("<span"))
          throw new Error("Form default settings failed in SSR");
      } finally {
        root.Form.setPropsDefaults({ layout: undefined });
        root.Form.Item.setPropsDefaults({ htmlFor: "delivery-note", labelComponent: undefined, feedback: undefined });
      }
      const providerModule = await load(${JSON.stringify(pkg.name + "/config-provider")});
      if (root.configProviderProps !== providerModule.configProviderProps) throw new Error("Provider metadata identity mismatch");
      root.ConfigProvider.setPropsDefaults({ dir: "rtl" });
      try {
        const markup = renderToString(React.createElement(providerModule.default, {}, "Shipping"));
        if (!markup.includes('dir="rtl"') || !markup.includes("Shipping")) throw new Error("Provider defaults failed in SSR");
      } finally { root.ConfigProvider.setPropsDefaults({ dir: undefined }); }
      const peopleMeta = await load(${JSON.stringify(pkg.name + "/people-select")});
      if (root.peopleSelectProps !== peopleMeta.peopleSelectProps ||
          root.peopleSelectProps.defaultValue.default() !== "" ||
          root.peopleSelectProps.defaultValue.default({multiple:true}) === root.peopleSelectProps.defaultValue.default({multiple:true}))
        throw new Error("PeopleSelect defaults or export identity mismatch");
      root.PeopleSelect.setPropsDefaults({ multiple: true, isLabel: true });
      try {
        const markup = renderToString(React.createElement(peopleMeta.default, { renderRead: ({value}) => JSON.stringify(value) }));
        if (markup !== "[]") throw new Error("PeopleSelect multiple default failed");
      } finally { root.PeopleSelect.setPropsDefaults({ multiple: undefined, isLabel: undefined }); }
      const emptyEntry = await load(${JSON.stringify(pkg.name + "/empty")});
      const loadingEntry = await load(${JSON.stringify(pkg.name + "/loading")});
      if (root.emptyProps !== emptyEntry.emptyProps || root.loadingProps !== loadingEntry.loadingProps ||
          root.emptyProps.imageSize.default !== "md" || root.loadingProps.type.default !== "circle")
        throw new Error("Empty or Loading prop metadata mismatch");
      root.Empty.setPropsDefaults({imageSize:32, description:"No parcels"});
      root.Loading.setPropsDefaults({loading:true, tip:"Loading parcels", hideIcon:true});
      try {
        const empty = renderToString(React.createElement(emptyEntry.default));
        const busy = renderToString(React.createElement(loadingEntry.default, {}, "Parcel list"));
        const idle = renderToString(React.createElement(loadingEntry.default, {loading:false}, "Parcel list"));
        if (!empty.includes("width:32px") || !empty.includes("No parcels") ||
            !busy.includes('aria-busy="true"') || !busy.includes("Loading parcels") ||
            busy.includes("loading__indicator") || idle.includes("Loading parcels"))
          throw new Error("Empty or Loading configured SSR defaults failed");
        for (const component of ["input", "textarea"]) {
          const field = await load(${JSON.stringify(pkg.name + "/")} + component);
          const markup = renderToString(React.createElement(field.default, {readPretty:true, loading:true, defaultValue:"Saved"}));
          if (!markup.includes("Saved") || !markup.includes('role="status"') ||
              !markup.includes("Loading parcels") || markup.includes("loading__circle"))
            throw new Error(component + " read view lost configured Loading feedback");
          const reference = renderToString(React.createElement(field.default, {editMode:"click", loading:true, defaultValue:"Saved"}));
          if (!reference.includes("c-field-presentation__reference") || !reference.includes("c-pending-feedback") ||
              !reference.includes("Loading parcels") || reference.includes("loading__circle"))
            throw new Error(component + " deferred reference lost configured Loading feedback");
        }
      } finally {
        root.Empty.setPropsDefaults({imageSize:undefined, description:undefined});
        root.Loading.setPropsDefaults({loading:undefined, tip:undefined, hideIcon:undefined});
      }
      const tagEntry = await load(${JSON.stringify(pkg.name + "/tag")});
      if (root.Tag !== tagEntry.default || root.Tag !== tagEntry._TagComponent ||
          root.tagProps !== tagEntry.tagProps || !root.tagProps.variant.validator("outline"))
        throw new Error("Tag public entry mismatch");
      root.Tag.setPropsDefaults({ variant:"outline", closable:true });
      try {
        const markup = renderToString(React.createElement(tagEntry.default, {checkable:true, value:false}, "Parcel"));
        if (!markup.includes("tag--variant-outline") || !markup.includes('aria-checked="false"') ||
            !markup.includes("tag__close-btn") || markup.includes("fade-enter"))
          throw new Error("Tag configured defaults or SSR mismatch");
      } finally {
        root.Tag.setPropsDefaults({variant:undefined, closable:undefined});
      }
      const alertEntry = await load(${JSON.stringify(pkg.name + "/alert")});
      const alertMarkup = renderToString(React.createElement(alertEntry.default, {status:"default", closable:true}));
      if (root.Alert !== alertEntry.default || root.Alert !== alertEntry._AlertComponent ||
          root.alertProps !== alertEntry.alertProps || !alertMarkup.includes("alert__icon") ||
          (alertMarkup.match(/<svg/g) ?? []).length !== 2) throw new Error("Alert public entry or SSR mismatch");
      const paperEntry = await load(${JSON.stringify(pkg.name + "/paper")});
      const paperMarkup = renderToString(React.createElement(paperEntry.default, {width: "1.2e2", elevation: true, bordered: true}));
      if (root.Paper !== paperEntry.default || root.Paper !== paperEntry._PaperComponent ||
          root.paperProps !== paperEntry.paperProps || !paperMarkup.includes("width:120px") ||
          !paperMarkup.includes("elevation--2") || !paperMarkup.includes("paper--bordered"))
        throw new Error("Paper public entry or SSR mismatch");
      const rowEntry = await load(${JSON.stringify(pkg.name + "/row")});
      const colEntry = await load(${JSON.stringify(pkg.name + "/col")});
      const gridMarkup = renderToString(React.createElement(rowEntry.default, {gutter: [10, 8]},
        React.createElement(colEntry.default, {sm: {span: 12, order: -1}})));
      if (rowEntry.default !== root.Row || rowEntry._RowComponent !== root.Row ||
          colEntry.default !== root.Col || colEntry._ColComponent !== root.Col ||
          root.rowProps !== rowEntry.rowProps || root.colProps !== colEntry.colProps ||
          !gridMarkup.includes("padding-left:5px") || !gridMarkup.includes("col--span-sm-12"))
        throw new Error("Row and Col package contract failed");
      const scopedGrid = renderToString(React.createElement(root.ConfigProvider,{prefixCls:"desk"},
        React.createElement(rowEntry.default,{align:"center"},React.createElement(colEntry.default,{md:{order:-1}},
          React.createElement(paperEntry.default,{elevation:true,bordered:true},"Dispatch")))));
      for (const token of ["desk-row--align-center", "desk-col--order-md", "--desk-col-order-md:-1", "desk-paper--bordered", "desk-elevation--2"]) {
        if (!scopedGrid.includes(token)) throw new Error("Missing packed grid style: " + token);
      }
      const badge = await load(${JSON.stringify(pkg.name + "/badge")});
      const badgeMarkup = renderToString(React.createElement(badge.default, {content: 105}));
      const inbox = renderToString(React.createElement(root.ConfigProvider,{prefixCls:"mail"},
        React.createElement(root.Space,{split:"·"},
          React.createElement(badge.default,{content:4,max:3},"Inbox"),
          React.createElement(root.Divider,{description:"Updates"}),
          React.createElement(root.Skeleton,{rows:1}),
          React.createElement(root.Skeleton.Line,{rows:1}),React.createElement(root.Skeleton.Shape,{shape:"circle"}))));
      for (const token of ["mail-space__item-split","mail-badge__content","3+","mail-divider__text","mail-skeleton__shimmer","mail-skeleton-line__row","mail-skeleton-shape--circle"]) {
        if (!inbox.includes(token)) throw new Error("Missing packed inbox markup: " + token);
      }
      if (root.badgeProps !== badge.badgeProps || root.Badge !== badge._BadgeComponent ||
          badge.default !== root.Badge || !badgeMarkup.includes("99+")) throw new Error("Badge package contract failed");
      if (root.resultProps !== resultProps || resultProps.status.default !== "info" ||
          !resultProps.animation.default || !root.resultStatuses.every(resultProps.status.validator) ||
          resultProps.status.validator("invalid")) throw new Error("Result prop metadata contract failed");
      const languages = await load(localeEntry);
      const provider = (await load(providerEntry)).default;
      const Alert = (await load(${JSON.stringify(pkg.name + "/alert")})).default;
      const html = renderToString(React.createElement(provider, {locale: languages.cedarEnUS}, React.createElement(Alert, {closable:true})));
      if (!html.includes('aria-label="Close"')) throw new Error("Scoped locale is not reaching the Alert subpath");
      const Avatar = avatars.default;
      if (Avatar.Group !== avatars.AvatarGroup) throw new Error("Avatar.Group does not match the named export");
      const groupHtml = renderToString(React.createElement(avatars.AvatarGroup, {maxCount:1},
        React.createElement(Avatar, null, "A"), React.createElement(Avatar, null, "B")));
      if (!groupHtml.includes("+1") || !groupHtml.includes('aria-expanded="false"')) throw new Error("AvatarGroup SSR failed");
      const avatarHtml = renderToString(React.createElement(Avatar, { imageUrl:"/profile.png", alt:"Ada", lazy:true }));
      if (!avatarHtml.includes('alt="Ada"') || !avatarHtml.includes('loading="lazy"')) throw new Error("Avatar SSR failed");
      const Empty = (await load(${JSON.stringify(pkg.name + "/empty")})).default;
      const { Loading, LoadingOverlay } = await load(${JSON.stringify(pkg.name + "/loading")});
      const feedbackHtml = renderToString(React.createElement(provider, {locale: languages.cedarEnUS},
        React.createElement(Empty), React.createElement(Loading), React.createElement(LoadingOverlay, { host: null, loading: true })));
      if (!feedbackHtml.includes("No Data") || !feedbackHtml.includes('role="status"') || feedbackHtml.includes("loading-directive")) {
        throw new Error("Empty, Loading or LoadingOverlay failed server rendering");
      }
    }
    for (const api of [rootESM, rootCJS]) {
      for (const [field, count] of [["Date", 1], ["DateRange", 2], ["Time", 1], ["TimeRange", 2]]) {
        const markup = renderToString(React.createElement(api.FormItem, { validateStatus: "danger" },
          React.createElement(api[field], { editMode: "direct", status: "default", "aria-invalid": "spelling" })));
        const inputs = (markup.match(/<input[^>]*>/g) ?? []).filter(tag => tag.includes('role="combobox"'));
        if (inputs.length !== count || inputs.some(tag => !tag.includes('aria-invalid="spelling"')))
          throw Error(field + " failed packed field validation precedence");
      }
      const drawer = api === rootESM ? await import("${pkg.name}/drawer") : require("${pkg.name}/drawer");
      drawer.default.open({content:"SSR drawer"}).close();
      const drawerMarkup = renderToString(React.createElement(drawer.default, {open:true, popupContainer:false, title:"Filters", placement:"bottom", height:320}));
      if (api.Drawer !== drawer.default || !drawerMarkup.includes('aria-label="Filters"') || !drawerMarkup.includes('height:320px')) throw new Error("Drawer SSR or export mismatch");
      const dialog = api === rootESM ? await import("${pkg.name}/dialog") : require("${pkg.name}/dialog");
      const serverDialog = dialog.default.confirm("Archive?");
      serverDialog.update({ message:"Changed" });
      serverDialog.close();
      if (await serverDialog !== undefined) throw new Error("Dialog SSR service result mismatch");
      const dialogMarkup = renderToString(React.createElement(dialog.default, {open:true, popupContainer:false, title:"Archive draft?"}));
      if (api.Dialog !== dialog.default || !dialogMarkup.includes('role="dialog"') || !dialogMarkup.includes('aria-label="Archive draft?"')) throw new Error("Dialog SSR or export mismatch");
      const notification = api === rootESM ? await import("${pkg.name}/notification") : require("${pkg.name}/notification");
      const exported = renderToString(React.createElement(notification.NotificationComponent, {content:"Export ready"}));
      notification.default.default("Server call").close();
      if (!exported.includes("c-notification-default") || !exported.includes("c-notification--variant-standard"))
        throw new Error("Implicit notification surface mismatch");
      for (const variant of ["default","standard","text","outline","tonal"]) {
        const markup = renderToString(React.createElement(notification.NotificationComponent, {variant,status:"success"}));
        if (!notification.notificationProps.variant.validator(variant) || !markup.includes("c-notification--variant-" + variant))
          throw new Error("Notification variant mismatch: " + variant);
      }
      if (api.Notification !== notification.default || !exported.includes('role="alert"') || !exported.includes("Export ready")) throw new Error("Notification SSR or export mismatch");
      const message = api === rootESM ? await import("${pkg.name}/message") : require("${pkg.name}/message");
      const { position, duration, popupContainer } = message.messageProps;
      if (position.default !== "top" || !["top", "center", "bottom"].every(position.validator) || position.validator("left"))
        throw new Error("Message position contract mismatch");
      if (duration.default !== 3000 || ![0, 0.5, 3000].every(duration.validator) || [-1, Infinity, NaN, "0"].some(duration.validator))
        throw new Error("Message duration contract mismatch");
      if (!popupContainer.validator(false) || !popupContainer.validator("#feedback") || popupContainer.validator(true))
        throw new Error("Message popup container contract mismatch");
      const waitingMessage = renderToString(React.createElement(message.default.Component,{open:true,popupContainer:false,
        status:"primary",variant:"standard",loading:true,overlay:true,overlayClass:"draft-mask"}));
      if (typeof message.default.primary !== "function" || !waitingMessage.includes("draft-mask") ||
          !waitingMessage.includes("c-message-spinner") || !waitingMessage.includes("c-message--variant-standard"))
        throw new Error("Missing Message overlay or loading contract");
      const notice = renderToString(React.createElement(message.default.Component, {open:true,popupContainer:false,content:"Draft saved"}));
      if (api.Message !== message.default || !notice.includes('role="alert"') || !notice.includes("Draft saved")) throw new Error("Message SSR or export mismatch");
      const manager = api === rootESM ? await import("${pkg.name}/table-column-manager") : require("${pkg.name}/table-column-manager");
      const columnPanel = renderToString(React.createElement(manager.default, {inline:true,options:[{dataIndex:"order",title:"Parcel"}]}));
      if (manager.default !== api.TableColumnManager || manager.useTableColumnManager !== api.useTableColumnManager ||
        !columnPanel.includes("Parcel") || !columnPanel.includes("c-table-column-manager")) throw new Error("Column manager consumer entry or inline markup mismatch");
      const calendar = api === rootESM ? await import("${pkg.name}/calendar") : require("${pkg.name}/calendar");
      const yearGrid = renderToString(React.createElement(calendar.default, {mode:"year", isWeek:true,
        value:new Date(2024,1,29), renderCell:({year,month,date})=>year===2024 && month===2 && date===29 ? "Stocktake" : null}));
      if ((yearGrid.match(/class="c-calendar-month-title"/g) ?? []).length !== 12 || !yearGrid.includes("Stocktake") ||
          !yearGrid.includes('class="c-icon c-icon-left"') || !yearGrid.includes('class="c-icon c-icon-right"') ||
          !yearGrid.includes('data-calendar-cell="2024-02-29"')) throw Error("Calendar full-year SSR failed");
      const month = renderToString(React.createElement(calendar.default, {defaultValue:new Date(2024,1,29),panel:true}));
      if (calendar.default !== api.Calendar || !month.includes('data-calendar-cell="2024-02-29"') ||
        !month.includes('c-calendar-month-row')) throw new Error("Calendar consumer entry or month markup mismatch");
      const carousel = api === rootESM ? await import("${pkg.name}/carousel") : require("${pkg.name}/carousel");
      carousel.CarouselItem.setPropsDefaults({});
      const slide = renderToString(React.createElement(carousel.default, null, React.createElement(carousel.CarouselItem, null, "Trip")));
      if (carousel.default !== api.Carousel || api.Carousel.Item !== carousel.CarouselItem || !slide.includes('aria-roledescription="slide"') || !slide.includes("Trip")) throw new Error("Carousel SSR or export mismatch");
      const popconfirm = api === rootESM ? await import("${pkg.name}/popconfirm") : require("${pkg.name}/popconfirm");
      const placement = popconfirm.popconfirmProps.placement;
      const statusType = popconfirm.popconfirmProps.status;
      for (const side of ["top", "right", "bottom", "left"]) {
        if (![side, side+"-start", side+"-end"].every(placement.validator)) throw new Error("Popconfirm placement contract failed");
      }
      if (placement.validator("center") || !["info", "success", "warning", "danger"].every(statusType.validator) ||
          statusType.validator("error") || statusType.validator("constructor")) throw new Error("Popconfirm property validation failed");
      const confirmation = renderToString(React.createElement(popconfirm.default, {defaultOpen:true,popupContainer:false,content:"Archive draft?"}, React.createElement("button",null,"Archive")));
      if (popconfirm.default !== api.Popconfirm || api.popconfirmProps.placement.default !== "top" || !confirmation.includes('role="dialog"') || !confirmation.includes("Archive draft?")) throw new Error("Popconfirm SSR or export mismatch");
      const toolbar = renderToString(React.createElement(popconfirm.default, {
        defaultOpen: true, popupContainer: false, content: "Archive draft?",
        renderReference: ({ bindReference }) => React.createElement("div", null,
          React.createElement("button", {type: "button"}, "Preview"),
          React.createElement("button", {type: "button", ...bindReference()}, "Archive")),
      }));
      const archiveTag = toolbar.match(/<button[^>]*>Archive</)?.[0];
      const dialogId = archiveTag?.match(/aria-controls="([^"]+)"/)?.[1];
      if (!toolbar.includes('<button type="button">Preview</button>') || !dialogId ||
          !toolbar.includes('id="' + dialogId + '"') || !archiveTag.includes('aria-haspopup="dialog"'))
        throw new Error("Popconfirm nested reference lost its dialog relationship in the installed package");
      const utils = api === rootESM ? await import("${pkg.name}/utils") : require("${pkg.name}/utils");
      if (utils.stringToBase64 !== api.stringToBase64 || utils.base64ToString !== api.base64ToString ||
          utils.base64ToString(api.stringToBase64("港口🚢")) !== "港口🚢") throw new Error("UTF-8 Base64 export mismatch");
      try {
        api.FieldDecorator.setPropsDefaults({hint:true});
        for (const Embedded of [api.Input, api.InputNumber, api.Textarea]) {
          const html = renderToString(React.createElement(Embedded,{placeholder:"Sample"}));
          if (!html.includes("__placeholder")) throw new Error("Embedded field ignored configured hint");
        }
      } finally {
        api.FieldDecorator.setPropsDefaults({hint:undefined});
      }
      if (!renderToString(React.createElement(api.Color, {readPretty:true, value:"#123456"})).includes("#123456") || !api.colorProps.size.validator("md")) throw new Error("Color field SSR or prop exports failed");
      const picker = renderToString(React.createElement(api.ColorPicker, {defaultValue:"#123456", "aria-label":"Brand color"}));
      if (!picker.includes("c-color-picker-panel") || !picker.includes("123456") || !api.colorPickerProps.hideTrigger.default)
        throw new Error("ColorPicker SSR or prop exports failed");
      api.ColorPicker.setPropsDefaults({hideTrigger:false,showText:true});
      try {
        const button = renderToString(React.createElement(api.ColorPicker,{defaultValue:"#123456"}));
        if (!button.includes("<button") || !button.includes(">#123456<")) throw Error("Installed ColorPicker defaults missing");
      } finally {
        api.ColorPicker.setPropsDefaults({hideTrigger:undefined,showText:undefined});
      }
      const mergedTable = renderToString(React.createElement(api.Table, {
        data: Array.from({length: 100}, (_, key) => ({key: String(key), route: key, label: "merged-row-" + key})),
        columns: [{dataIndex: "route"}, {dataIndex: "label"}], pagination: false,
        virtualListProps: {height: 20, estimatedSize: 20, buffer: 0},
        spanMethod: ({rowIndex, columnIndex}) => rowIndex === 0 && columnIndex === 0 ? {rowspan: 3} : undefined,
      }));
      if (!mergedTable.includes('data-virtual-count="3"') || !mergedTable.toLowerCase().includes('rowspan="3"') ||
          !mergedTable.includes('>merged-row-2<') || mergedTable.includes('>merged-row-3<'))
        throw new Error("Installed Table must render the complete intersecting row span during SSR");
      const overflow = renderToString(React.createElement(api.OverflowList,{from:"start",min:1},React.createElement("span",null,"Team A"),React.createElement("span",null,"Team B")));
      if (!overflow.includes("Team A") || !overflow.includes("Team B") || overflow.includes("c-overflow-list-overflow") ||
          api.overflowListProps.margin.default !== 8) throw new Error("OverflowList initial server render or exports failed");
      for (const name of ["timeProps", "timeRangeProps"]) {
        const field = api[name];
        if (field.loadingMode.default !== "default" || !field.loadingMode.validator("line") ||
            field.loadingMode.validator("unknown")) throw new Error("Field appearance metadata mismatch for " + name);
      }
      if (api.cascaderProps.hint.default !== false || api.cascaderProps.loadingMode.default !== "default" || !api.cascaderProps.loadingMode.validator("line"))
        throw new Error("Cascader appearance metadata mismatch");
      const field = renderToString(React.createElement(api.FieldDecorator, {tag:"span",id:"order-code",placeholder:"Order",hint:true,value:0,clearable:true,loading:true,loadingMode:"line"}));
      if (!field.startsWith("<span") || !field.includes('for="order-code"') || !field.includes("__clear-btn") ||
        !field.includes("__loading-line") || api.fieldDecoratorProps.hintCenter.default !== true)
        throw new Error("FieldDecorator exports or server rendering failed");
    }
    for (const entry of ${JSON.stringify(imports)}) {
      const esm = await import(entry);
      const cjs = require(entry);
      if (entry === ${JSON.stringify(pkg.name + "/table/core")}) {
        if (esm.TableCore !== esm.default || cjs.TableCore !== cjs.default || !cjs.TableCore ||
            "TableCore" in rootESM || "TableCore" in rootCJS) throw new Error("TableCore must remain independently importable through its dedicated entry");
        continue;
      }
      if (entry.endsWith("/date") || entry.endsWith("/date-range")) {
        const range = entry.endsWith("/date-range");
        const name = range ? "DateRangePicker" : "DatePicker";
        if (!esm[name] || esm[name] !== rootESM[name] || !cjs[name] || cjs[name] !== rootCJS[name]) throw new Error(entry + " picker entry mismatch");
        for (const Picker of [esm[name], cjs[name]]) {
          const html = renderToString(React.createElement(Picker, {showTime:true, defaultValue:range ? ["2026-12-01 09:00:00","2026-12-04 16:30:00"] : "2026-12-01 09:00:00", "aria-label":"Schedule"}));
          if (range) {
            const actions = options => renderToString(React.createElement(Picker,options));
            const endpoint = actions({rangeGrouping:"endpoint", showTime:true,
              defaultValue:["2026-12-01 09:00:00","2026-12-04 16:30:00"], timePickerProps:{format:"HH:mm"}});
            if (!endpoint.includes('aria-description="结束时间"') || !endpoint.includes("<span>2026-12-04</span></button>") ||
                !endpoint.includes('aria-label="选择时间 09:00"') || !endpoint.includes(">09:00</"))
              throw Error(entry + " endpoint date and footer time SSR mismatch");
            if (!actions({}).includes("c-date-panel-actions") || actions({showNowButton:false}).includes("c-date-panel-actions"))
              throw Error(entry + " current range action SSR mismatch");
          }
          if (!html.includes('aria-label="Schedule"') || (html.match(/aria-label="Hours"/g) ?? []).length !== (range?0:1) || (range && !html.includes("c-grouped-date-clock"))) throw new Error(entry + " grouped calendar SSR mismatch");
        }
        const fieldName = range ? "DateRange" : "Date";
        for (const [sub, root] of [[esm, rootESM], [cjs, rootCJS]]) {
          const Field = sub.default;
          if (range) {
            if (root.dateRangeProps !== sub.dateRangeProps || root.dateRangePickerProps !== sub.dateRangePickerProps)
              throw Error("Date range property export mismatch");
            if ("quickTimeDisabled" in sub.dateRangePickerProps || "showConfirmBtn" in sub.dateRangePickerProps)
              throw Error("Date range picker exposes private panel options");
            Field.setPropsDefaults({separator:" through "});
            Field.Picker.setPropsDefaults({rangeGrouping:"endpoint"});
            const inputHtml = renderToString(React.createElement(Field));
            const calendarHtml = renderToString(React.createElement(Field.Picker));
            if (!inputHtml.includes("through") || !calendarHtml.includes("c-range-grouping-summary"))
              throw Error("Date range configured defaults missing in SSR");
            Field.setPropsDefaults({separator:undefined});
            Field.Picker.setPropsDefaults({rangeGrouping:undefined});
          } else {
            if (root.dateProps !== sub.dateProps || root.datePickerProps !== sub.datePickerProps)
              throw Error("Date property export mismatch");
            Field.setPropsDefaults({ placeholder:"Delivery date" });
            Field.Picker.setPropsDefaults({ shortcutsPosition:"right" });
            if (!renderToString(React.createElement(Field)).includes('placeholder="Delivery date"') ||
                !renderToString(React.createElement(Field.Picker)).includes("c-date-panel__layout--right"))
              throw Error("Date configured defaults missing in SSR");
            Field.setPropsDefaults({placeholder:undefined});
            Field.Picker.setPropsDefaults({shortcutsPosition:undefined});
          }
          if (Field !== root[fieldName] || Field.Picker !== sub[name]) throw new Error(entry + " field or compound export mismatch");
          const fieldHtml = renderToString(React.createElement(Field, {defaultValue: range ? ["2026-12-09","2026-12-11"] : "2026-12-09", format:"DD/MM/YYYY"}));
          if ((fieldHtml.match(/role="combobox"/g) ?? []).length !== (range?2:1) || !fieldHtml.includes("09/12/2026")) throw new Error(entry + " field failed packed SSR");
        }
      }
      const primary = Object.keys(esm).find(name => name !== "default" && esm[name] === esm.default);
      if (!primary || rootESM[primary] !== esm.default || !cjs.default || rootCJS[primary] !== cjs.default) {
        throw new Error(entry + " does not expose the same component from its root and subpath");
      }
    }
  `);
  execFileSync(process.execPath, ["--no-experimental-require-module", runtimeCheckFile], { cwd: consumer, stdio: "inherit" });
  const paletteImports = uiBuild.modules.filter(name => name.startsWith("themes/"))
    .map((name, index) => `import palette${index} from "${pkg.name}/${name}";\nthemes.push(palette${index});`);
  await writeFile(path.join(consumer, "table-types.tsx"), [
    'import {createRef} from "react";',
    `import {Table, type TableInstance, type TablePaginationConfig} from "${pkg.name}";`,
    `import {TableColumn} from "${pkg.name}/table";`,
    'const table = createRef<TableInstance>(); const pagination: TablePaginationConfig = {pageSize:2};',
    'export const sheet = <Table ref={table} rowKey="id" data={[{id:1}]} pagination={pagination}><TableColumn dataIndex="key" /></Table>;',
    'table.current?.select([1,2]); table.current?.expandAll(false); table.current?.clearFilters("key"); table.current?.resetSorters();',
  ].join("\n"));
  await writeFile(path.join(consumer, "map-types.tsx"), [
    'import {createRef} from "react";',
    `import {Map, type MapInstance, type MapSelectEmits} from "${pkg.name}";`,
    `import {MapSelect, type MapSelectInstance, type MapEmits} from "${pkg.name}/map";`,
    'const map = createRef<MapInstance>(); const field = createRef<MapSelectInstance>();',
    'const events: MapEmits = {onInit(initial, completed) { console.log(initial, completed); }};',
    'const selection: MapSelectEmits = {onClear() { field.current?.focus(); }};',
    'export const maps = <><Map ref={map} value={{}} {...events}/><MapSelect ref={field} value={{}} {...selection}/></>;',
  ].join("\n"));
  await writeFile(path.join(consumer, "time-types.tsx"), [
    'import {createRef} from "react";',
    'import {Time, TimePicker, type TimePickerInstance, type TimeExpose, type TimeReadSlotProps, type TimeActionsSlotProps} from "@cedar-design/ui-react/time";',
    'import {TimeRange, TimeRangePicker, type TimeRangePickerInstance, type TimeRangeExpose, type TimeRangeReadSlotProps, type TimeRangeActionsSlotProps} from "@cedar-design/ui-react/time-range";',
    'import type {TimePickerInstance as RootPicker, TimeRangePickerInstance as RootRange} from "@cedar-design/ui-react";',
    'import type {TimePanelPresentationProps,TimePopupPresentationProps,TimeWheelPresentationProps,TimePickerProps} from "@cedar-design/ui-react/time";',
    'const panelOptions: TimePanelPresentationProps<TimePickerProps> = {className:"delivery-panel", title:"Delivery hours"};',
    'export const styled = <Time timePickerProps={panelOptions} popupProps={{placement:"top"}}/>;',
    '// @ts-expect-error Time bounds belong to the field',
    'export const wrongTime = <Time timePickerProps={{min:"20:00"}}/>;',
    '// @ts-expect-error The field owns opening',
    'export const wrongTrigger: TimePopupPresentationProps<{open:boolean}> = {open:true};',
    '// @ts-expect-error The time field owns its reference',
    'export const wrongReference: TimePopupPresentationProps<import("@cedar-design/ui-react/trigger").TriggerProps> = {renderReference:()=>null};',
    '// @ts-expect-error The panel owns the wheel model',
    'export const wrongWheel: TimeWheelPresentationProps<{value:string[]}> = {value:[]};',
    'const single = createRef<TimePickerInstance>(), range = createRef<TimeRangePickerInstance>();',
    'const singleRoot: RootPicker | null = single.current, rangeRoot: RootRange | null = range.current;',
    'export const panels = [<TimePicker ref={single}/>, <TimeRangePicker ref={range}/>];',
    'export const fields = [<Time ref={createRef<TimeExpose>()} renderRead={(s:TimeReadSlotProps)=>s.text} renderActions={(s:TimeActionsSlotProps)=><button disabled={!s.canConfirm} onClick={s.confirm}/>}/>, <TimeRange ref={createRef<TimeRangeExpose>()} renderRead={(s:TimeRangeReadSlotProps)=>s.text} renderActions={(s:TimeRangeActionsSlotProps)=><button disabled={!s.canConfirm} onClick={s.confirm}/>}/>];',
    'import type {TimeSuffixIconSlotProps} from "@cedar-design/ui-react/time";',
    'export const suffix = <Time renderSuffixIcon={(s:TimeSuffixIconSlotProps)=>s.popupOpen ? "Close" : "Open"}/>;',
  ].join("\n"));
  await writeFile(path.join(consumer, "hover-types.tsx"), [
    'import {createRef, type CSSProperties} from "react";',
    `import Hover, {type HoverInstance, type HoverOverlayInstance, type HoverValue} from "${pkg.name}/hover";`,
    'const styles: CSSProperties = {color:"teal"}; const value: HoverValue = styles;',
    'const binding = createRef<HoverInstance>(); const overlay = createRef<HoverOverlayInstance>();',
    'export const sample = <Hover ref={binding} value={value}>{ref=><button ref={ref}><Hover.Overlay ref={overlay} focusing/></button>}</Hover>;',
  ].join("\n"));
  await writeFile(path.join(consumer, "theme-types.tsx"), [
    `import ThemeProvider, { type StyleVars, type ThemeProviderDefaults } from "${pkg.name}/theme-provider";`,
    'const factory: NonNullable<ThemeProviderDefaults["styleVars"]> = () => ({"--c-provider-check": "11px"});',
    'ThemeProvider.setPropsDefaults({styleVars: factory});',
    'export const own = <ThemeProvider styleVars={{"--c-provider-check": "12px"}} />;',
    '// @ts-expect-error CSS variable factories configure defaults and are not instance props',
    'export const invalid = <ThemeProvider styleVars={factory} />;',
    "const themes: StyleVars[] = [];", ...paletteImports,
  ].join("\n"));
  await writeFile(path.join(consumer, "tsconfig.json"), JSON.stringify({
    compilerOptions: { strict: true, noEmit: true, module: "ESNext", moduleResolution: "bundler", jsx: "react-jsx", types: ["react"] },
    files: ["main.tsx", "time-types.tsx", "map-types.tsx", "table-types.tsx", "hover-types.tsx", "theme-types.tsx", ...demoFiles],
  }));
  execFileSync(path.resolve("node_modules/.bin/tsc"), ["-p", consumer], { stdio: "inherit" });
  const commonJsTypes = path.join(consumer, "node16-require.cts");
  const esmTypes = path.join(consumer, "node16-import.mts");
  await writeFile(commonJsTypes, dualEntries.map((entry, i) =>
    `import entry${i} = require(${JSON.stringify(entry)});`).join("\n"));
  await writeFile(esmTypes, dualEntries.map((entry, i) =>
    `import * as entry${i} from ${JSON.stringify(entry)};`).join("\n"));
  const node16Config = path.join(consumer, "tsconfig.node16.json");
  await writeFile(node16Config, JSON.stringify({
    compilerOptions: { module: "node16", strict: true, noEmit: true },
    files: ["node16-require.cts", "node16-import.mts"],
  }));
  execFileSync(path.resolve("node_modules/.bin/tsc"), ["-p", node16Config], { stdio: "inherit" });
  using compiler = new API();
  using program = compiler.createProgram([esmTypes, commonJsTypes], {
    module: ModuleKind.Node16,
    strict: true,
  });
  const { checker } = program.getProject();
  function declarationNames(entry, consumerFile, mode, suffix) {
    const declaration = program.getResolvedModule(consumerFile, entry, mode)?.resolvedFileName;
    if (!declaration?.endsWith(suffix)) {
      throw new Error(`${entry} resolved to ${declaration ?? "nothing"} instead of a ${suffix} declaration`);
    }
    const moduleSymbol = checker.getSymbolOfSourceFile(declaration);
    if (!moduleSymbol) throw new Error(`No module declaration for ${entry} at ${declaration}`);
    const names = new Set(checker.getExportsOfModule(moduleSymbol).map(symbol => symbol.name));
    // Default-only CommonJS entries model module.exports with TypeScript's export assignment.
    if (moduleSymbol.getExports().has("export=")) names.add("default");
    return names;
  }
  for (const entry of dualEntries) {
    const esmNames = declarationNames(entry, esmTypes, ModuleKind.ESNext, ".d.ts");
    const cjsNames = declarationNames(entry, commonJsTypes, ModuleKind.CommonJS, ".d.cts");
    const esmOnly = [...esmNames.difference(cjsNames)];
    const cjsOnly = [...cjsNames.difference(esmNames)];
    if (esmOnly.length || cjsOnly.length) {
      throw new Error(`Declaration exports differ for ${entry} (import only: ${esmOnly.join(", ")}; require only: ${cjsOnly.join(", ")})`);
    }
  }
  console.log(`Node16 declaration resolution and export names match for ${dualEntries.length} packed entries`);
  await build({
    configFile: false,
    root: consumer,
    logLevel: "warn",
    build: { outDir: path.join(consumer, "dist") },
  });
  const assets = path.join(consumer, "dist/assets");
  const cssFiles = (await readdir(assets)).filter((file) =>
    file.endsWith(".css"),
  );
  const consumerCss = (
    await Promise.all(
      cssFiles.map((file) => readFile(path.join(assets, file), "utf8")),
    )
  ).join("");
  if (!consumerCss.includes("margin-inline-end:var(--c-tag-icon-margin-right)") ||
      !consumerCss.includes("margin-inline-start:var(--c-tag-close-margin-left)"))
    throw new Error("Packed Tag must retain direction-aware icon spacing");
  if (
    !consumerCss.includes("--c-input-caret-color") ||
    !consumerCss.includes(".c-table-core-viewport") ||
    !consumerCss.includes(".c-split-pane-second") ||
    !consumerCss.includes(".c-layout-has-sider") || !consumerCss.includes(".c-resizebox-direction-right") ||
    !consumerCss.includes(".c-image-preview__stage") ||
    !consumerCss.includes(".c-input")
  )
    throw new Error("Consumer CSS was tree-shaken");
} finally {
  await rm(consumer, { recursive: true, force: true });
}
console.log("Exports, CJS, CSS and independent consumer build passed");
