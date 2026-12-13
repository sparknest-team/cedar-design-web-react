"use client";
import { useLayoutEffect } from '../_utils/use-layout-effect'
import { forwardRef, useRef } from 'react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { useConfig } from '../config-provider/context'
import { alertIcons } from '../alert/icons'
import { useMessageTimer } from '../message/useMessageTimer'

import { surfaceVariants, type SurfaceVariant } from '../_utils/surface-variants'

export const notificationStatuses = ['default', 'info', 'success', 'warning', 'danger'] as const
export type NotificationStatus = (typeof notificationStatuses)[number]
export type NotificationVariant = SurfaceVariant
export type NotificationContent = ReactNode | (() => ReactNode)
export type NotificationInstance = HTMLLIElement
export interface NotificationProps extends Omit<ComponentPropsWithRef<'li'>, 'title' | 'content' | 'onClose'> {
  variant?: NotificationVariant
  status?: NotificationStatus
  title?: NotificationContent
  content?: NotificationContent
  footer?: NotificationContent
  icon?: NotificationContent
  closeIcon?: NotificationContent
  closeIconElement?: NotificationContent
  showIcon?: boolean
  closable?: boolean
  duration?: number
  resetOnUpdate?: boolean
  closeButtonAriaLabel?: string
  onClose?: () => void
}
export const notificationProps = {
  variant: { type: String, default: 'standard', validator: (value: NotificationVariant) => surfaceVariants.includes(value) },
  status: { type: String, default: 'default', validator: (value: NotificationStatus) => notificationStatuses.includes(value) }, showIcon: { type: Boolean, default: true }, closable: Boolean,
  duration: { type: Number, default: 3000, validator: (value: number) => value >= 0 }, resetOnUpdate: Boolean,
  closeButtonAriaLabel: { type: String, default: 'Close notification' },
} as const
function render(value: NotificationContent) {
  return typeof value === 'function' ? value() : value
}
export const NotificationSurface = forwardRef<NotificationInstance, NotificationProps & { open: boolean }>(function NotificationSurface({ open, status = 'default', variant = 'standard', showIcon = true, closable = false, duration = 3000,
  resetOnUpdate = false, closeButtonAriaLabel = 'Close notification', title, children, content, footer, icon,
  closeIcon, closeIconElement, className, onClose, ...attrs }, ref) {
  const prefix = useConfig().prefixCls ?? 'c'
  const base = prefix + '-notification'
  const active = useRef(false)
  const closed = useRef(false)
  const close = () => {
    if (!open || !active.current || closed.current) return
    closed.current = true
    timer.clear()
    onClose?.()
  }
  const timer = useMessageTimer({ open, duration, pauseOnHover: false, resetOnUpdate, close })
  useLayoutEffect(() => {
    active.current = true
    return () => { active.current = false }
  }, [])
  const mounted = useRef(false)
  useLayoutEffect(() => {
    if (closed.current) timer.clear()
    else if (mounted.current) timer.restart()
    mounted.current = true
  })
  return <li {...attrs} ref={ref} role="alert" className={[base, base+'-'+status, variant && base+'--variant-'+variant, closable && base+'-closable',className].filter(Boolean).join(' ')}>
    {showIcon && <div className={base+'-left'}><div className={base+'-icon'}>
      {icon == null ? alertIcons[status === 'default' ? 'info' : status] : render(icon)}
    </div></div>}
    <div className={base+'-right'}>
      {(children != null || title != null) && <div className={base+'-title'}>{children ?? render(title)}</div>}
      {content != null && <div className={base+'-content'}>{render(content)}</div>}
      {footer != null && <div className={base+'-footer'}>{render(footer)}</div>}
    </div>
    {closable && <button type="button" aria-label={closeButtonAriaLabel} className={base+'-close-btn'} onClick={event => {
      if (event.nativeEvent.composedPath().includes(event.currentTarget)) close()
    }}>
      {closeIconElement != null ? render(closeIconElement) : <span className={prefix+'-icon-hover'}>{closeIcon != null ? render(closeIcon) : alertIcons.close}</span>}
    </button>}
  </li>
})

export const NotificationComponent = forwardRef<NotificationInstance, NotificationProps>(function NotificationComponent(props, ref) {
  return <NotificationSurface {...props} ref={ref} open />
})
