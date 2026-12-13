"use client"
import { useConfig } from "../config-provider/context";
import { createNamespace } from "../_utils/constant";
import { isDevelopment } from "../_utils/development";
import { forwardRef, type CSSProperties } from 'react'
import { withPropsDefaults } from '../_utils/with-props-defaults'
import { badgeProps, type BadgeProps, type BadgeInstance } from './props'


const BadgeControl = forwardRef<BadgeInstance, BadgeProps>(function Badge(props, ref) {
  const {
    children, description, content, badgeContent, dot: explicitDot, max = 99, show = true, showZero, offsetX=0, offsetY=0, textColor, color, mode='floating', position='top-right', inlinePosition='end', size='md', status='danger', variant='default', className, ...attrs
  } = props
  const { n } = createNamespace("badge", useConfig().prefixCls)
  if (isDevelopment) {
    const checked = { content, max, offsetX, offsetY, mode, position, inlinePosition, size, status, variant }
    for (const name of Object.keys(checked) as (keyof typeof checked)[]) {
      const value = checked[name]
      if (value !== undefined && !badgeProps[name].validator(value)) {
        console.warn(`[Badge] Invalid ${name}: ${String(value)}`)
      }
    }
  }
  const dot = content === undefined || explicitDot
  const hasChildren = Object.hasOwn(props, 'children')
  const hasHost = hasChildren || Boolean(description)
  const hasBadgeContent = Object.hasOwn(props, 'badgeContent')
  const inline = !hasHost || mode === 'inline'
  const visible = show && (typeof content !== 'number' || (Number.isFinite(content) && (content > 0 || (content === 0 && showZero))))
  const limit = Number.isFinite(max) && max >= 0 ? max : 99
  const value = typeof content === 'number' && limit > 0 && content > limit ? limit+'+' : content
  const offset: CSSProperties = {}
  if (!inline && Number.isFinite(offsetX) && offsetX !== 0) offset[position.includes('left') ? 'marginLeft' : 'marginRight'] = offsetX
  if (Number.isFinite(offsetY) && offsetY !== 0) offset[inline ? (inlinePosition === 'start' ? 'marginBlockStart':'marginBlockEnd') : position.startsWith('bottom') ? 'marginBottom':'marginTop'] = offsetY
  const paint: CSSProperties =
    variant === 'outline'
      ? { borderColor: color, color: textColor || color }
      : variant === 'tonal'
        ? { backgroundColor: color ? `color-mix(in srgb, ${color} 15%, transparent)` : undefined, color: textColor || color }
        : { backgroundColor: color, color: textColor }
  const classes = [
    n(), n(inline ? '--mode-inline' : '--mode-floating'),
    n(inline ? '--inline-position-'+inlinePosition : '--position-'+position),
    n('--size-'+size), n('--status-'+status), n('--variant-'+variant), dot && n('--dot'), className,
  ]
  return <span {...attrs} ref={ref} className={classes.filter(Boolean).join(' ')}><span className={n('wrapper')}>
    {visible && <span className={[n('content-wrapper'), hasBadgeContent && n('custom-dot')].filter(Boolean).join(' ')} style={offset}>
      {hasBadgeContent ? badgeContent : <span className={n(dot ? 'dot-content' : 'content')} style={paint}>{dot ? null : value}</span>}
    </span>}
    {hasHost && <span className={n('description-wrapper')}>{hasChildren ? children : description}</span>}
  </span></span>
})

export const Badge = withPropsDefaults<BadgeProps, BadgeInstance>(BadgeControl, badgeProps)
