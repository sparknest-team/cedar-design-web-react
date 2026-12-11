"use client";
import { useConfig } from "../config-provider/context";
import { createNamespace } from "../_utils/constant";
import { isDevelopment } from "../_utils/development";
import { withPropsDefaults } from "../_utils/with-props-defaults";
import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from "react";
import { Info, Success, Warning, Danger, Question, Empty } from "./StatusIcons";
import { Forbidden } from "./Forbidden";
import { NotFound } from "./NotFound";
import { ServerError } from "./ServerError";

export const resultStatuses = ["info", "success", "warning", "danger", "question", "empty", "403", "404", "500"] as const;
export type ResultStatus = (typeof resultStatuses)[number];

export const resultProps = {
  status: {
    type: String,
    default: "info",
    validator: (value: unknown): value is ResultStatus => resultStatuses.includes(value as ResultStatus),
  },
  title: String,
  subtitle: String,
  imageSize: [String, Number],
  animation: { type: Boolean, default: true },
} as const;

export interface ResultProps extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  status?: ResultStatus;
  title?: ReactNode;
  subtitle?: ReactNode;
  imageSize?: number | string;
  animation?: boolean;
  icon?: ReactNode | ((props: {size?: string}) => ReactNode);
  extra?: ReactNode;
}
export type ResultInstance = HTMLDivElement;
const graphics = {info: Info, success: Success, warning: Warning, danger: Danger, question: Question, empty: Empty,
  "403": Forbidden, "404": NotFound, "500": ServerError};

const ResultControl = forwardRef<ResultInstance, ResultProps>(function Result({
  status = resultProps.status.default, title, subtitle, imageSize, animation = resultProps.animation.default, icon, extra, children, className, ...attrs
}, ref) {
  const { prefixCls = "c" } = useConfig();
  const { n } = createNamespace("result", prefixCls);
  if (isDevelopment && !resultProps.status.validator(status)) {
    console.warn(`[Result] Invalid status: ${String(status)}`);
  }
  const size = typeof imageSize === "number" || (typeof imageSize === "string" && /^[-+]?\d+$/.test(imageSize))
    ? imageSize + "px" : imageSize;
  const Graphic = Object.hasOwn(graphics, status) ? graphics[status] : undefined;
  const custom = icon != null && typeof icon !== "boolean";
  return <div {...attrs} ref={ref} className={[n(), prefixCls + "--box", className].filter(Boolean).join(" ")}>
    <div className={n("image-container")} aria-hidden={custom ? undefined : true}>
      {custom ? typeof icon === "function" ? icon({size}) : icon : <div
        className={[n("image"), n(status), animation && n("--animated")].filter(Boolean).join(" ")}
        style={{"--c-result-image-size":size} as CSSProperties}>{Graphic && <Graphic/>}</div>}
    </div>
    {title != null && title !== "" && title !== false && <div className={n("title")}>{title}</div>}
    {subtitle != null && subtitle !== "" && subtitle !== false && <div className={n("subtitle")}>{subtitle}</div>}
    {extra != null && extra !== false && <div className={n("extra")}>{extra}</div>}
    {children != null && children !== false && <div className={n("content")}>{children}</div>}
  </div>;
});

export const Result = withPropsDefaults<ResultProps, ResultInstance>(
  ResultControl, resultProps,
);
