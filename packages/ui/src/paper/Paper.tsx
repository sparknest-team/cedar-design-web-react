"use client";
import { useConfig } from "../config-provider/context";
import { isDevelopment } from "../_utils/development";
import { forwardRef, useCallback, useImperativeHandle, useRef } from 'react'
import { elevationClass } from '@cedar-design/shared-react'
import { withPropsDefaults } from '../_utils/with-props-defaults'
import { useRippleRef } from '../ripple'
import { paperProps, toPaperSize, type PaperProps, type PaperInstance } from './props'

const PaperControl = forwardRef<PaperInstance, PaperProps>(function Paper({
  bordered, elevation = false, ripple = false, radius, width, height, round, inline,
  className, style, onClick, ...attrs
}, ref) {
  const prefix = useConfig().prefixCls ?? "c"
  const base = prefix + "-paper"
  const host = useRef<PaperInstance>(null)
  const rippleRef = useRippleRef<PaperInstance>({ disabled: !ripple })
  const attach = useCallback((node: PaperInstance | null) => {
    host.current = node
    rippleRef(node)
  }, [rippleRef])
  useImperativeHandle(ref, () => host.current!, [])
  const checked = { width, height, radius, elevation }
  if (isDevelopment) {
    for (const key of Object.keys(checked) as (keyof typeof checked)[]) {
      if (checked[key] !== undefined && !paperProps[key].validator(checked[key])) {
        console.warn(`[Paper] Invalid ${key}`)
      }
    }
  }
  const shadow = elevation == null ? false : typeof elevation === 'number' && !Number.isFinite(elevation) ? 2 : elevation
  const classes = [
    base, elevationClass(shadow, prefix), bordered && base+'--bordered', round && base+'--round',
    inline && base+'--inline', ripple && base+'--interactive', className,
  ]
  return <div {...attrs} ref={attach} className={classes.filter(Boolean).join(' ')}
    onClick={onClick && (event => {
      if (event.nativeEvent.composedPath().includes(event.currentTarget)) onClick(event)
    })}
    style={{ width: toPaperSize(width), height: toPaperSize(height), borderRadius: toPaperSize(radius), ...style }} />
})
export const Paper = withPropsDefaults<PaperProps, PaperInstance>(PaperControl, paperProps)
