"use client";
import { useLayoutEffect } from "../_utils/use-layout-effect";
import { forwardRef, useContext, useMemo, useState, type HTMLAttributes } from "react";
import { AppConfigContext, ConfigContext, createConfigScope, mergeConfig, type ConfigValues } from "./context";

import { withPropsDefaults } from "../_utils/with-props-defaults";
import { configProviderProps } from "./props";

export type ConfigProviderInstance = HTMLDivElement;
export interface ConfigProviderProps extends ConfigValues, Omit<HTMLAttributes<HTMLDivElement>, "dir"> { global?: boolean }
export type ConfigProviderSlots = Pick<ConfigProviderProps, "children" | "renderEmpty" | "loading">;
const ConfigRoot = forwardRef<HTMLDivElement, ConfigProviderProps>(function ConfigProvider({
  global, locale, size, prefixCls, dir, updateAtScroll, scrollToClose, renderEmpty, loading, style, children, ...attrs
}, ref) {
  const parent = useContext(ConfigContext);
  const parentScope = useContext(AppConfigContext);
  const [ownScope] = useState(createConfigScope);
  const [owner] = useState(() => Symbol("config-provider"));
  const scope = parentScope ?? ownScope;
  const value = useMemo(() => mergeConfig(parent, {
    locale, size, prefixCls, dir, updateAtScroll, scrollToClose, renderEmpty, loading,
  }), [parent, locale, size, prefixCls, dir, updateAtScroll, scrollToClose, renderEmpty, loading]);
  useLayoutEffect(() => {
    if (global && parentScope) return () => parentScope.remove(owner);
  }, [global, parentScope, owner]);
  useLayoutEffect(() => {
    if (global && parentScope) parentScope.set(owner, value);
  }, [global, parentScope, owner, value]);
  return <AppConfigContext.Provider value={scope}><ConfigContext.Provider value={value}>
    <div {...attrs} dir={dir} ref={ref} style={{display: "contents", ...style}}>{children}</div>
  </ConfigContext.Provider></AppConfigContext.Provider>;
});
export const ConfigProvider = withPropsDefaults<ConfigProviderProps, ConfigProviderInstance>(ConfigRoot, configProviderProps);
