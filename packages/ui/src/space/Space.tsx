'use client'
import { useConfig } from "../config-provider/context";
import { createNamespace } from "../_utils/constant";
import { isDevelopment } from "../_utils/development";
import { Children, Fragment, forwardRef, isValidElement, type ReactNode } from 'react'
import { withPropsDefaults } from '../_utils/with-props-defaults'
import { preset, spaceProps, type SpaceProps, type SpaceInstance } from './props'

function items(children: ReactNode, parent = ''): { key: string; child: ReactNode }[] {
  return Children.toArray(children).flatMap((child, index) => {
    const local = String(isValidElement(child) ? child.key : index)
    const key = parent + local.length + ':' + local
    if (isValidElement<{children?: ReactNode}>(child) && child.type === Fragment) return items(child.props.children, key)
    return typeof child === 'string' && !child.trim() ? [] : [{ key, child }]
  })
}
function unit(value: string | number) {
  return Number.isFinite(Number(value)) ? Number(value) + 'px' : value
}
const SpaceControl = forwardRef<SpaceInstance, SpaceProps>(function Space({
  size = 'md', wrap = false, direction = 'row', justify = 'flex-start', align,
  block = true, split, children, className, style, ...attrs
}, ref) {
  const { n } = createNamespace("space", useConfig().prefixCls)
  if (isDevelopment) {
    const checked = { size, direction, justify, align }
    for (const key of Object.keys(checked) as (keyof typeof checked)[]) {
      if (checked[key] !== undefined && !spaceProps[key].validator(checked[key])) {
        console.warn(`[Space] Invalid ${key}: ${String(checked[key])}`)
      }
    }
  }
  const trimmed = typeof size === 'string' ? size.trim() : size
  const resolved = spaceProps.size.validator(trimmed) ? trimmed : 'md'
  const gap = preset(resolved)
    ? `var(--c-space-size-${resolved}-row-gap) var(--c-space-size-${resolved}-column-gap)`
    : Array.isArray(resolved) ? resolved.map(unit).join(' ') : unit(resolved)
  const nodes = items(children)
  const separators = nodes.length > 1 ? items(split) : []
  const hasSplit = separators.length > 0
  const separator = separators.map(({key, child}) => <Fragment key={key}>{child}</Fragment>)
  const classes = [n(), block && n('--block'), wrap && hasSplit && n('--split-wrap'), className]
  return <div {...attrs} ref={ref} className={classes.filter(Boolean).join(' ')}
    style={{gap, flexDirection: direction, justifyContent: justify, alignItems: align ?? (direction === 'row' ? 'center' : 'stretch'), flexWrap: wrap ? 'wrap' : 'nowrap', ...style}}>
    {nodes.map(({key, child}, i) => <div key={key} className={n('group')}>
      <div className={n('item')}>{child}</div>
      {hasSplit && i + 1 < nodes.length && <div className={n('item-split')}>{separator}</div>}
    </div>)}
  </div>
})
export const Space = withPropsDefaults<SpaceProps, SpaceInstance>(SpaceControl, spaceProps)
