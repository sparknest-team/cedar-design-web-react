import { createPortal } from 'react-dom'
import { Activity, createRef, StrictMode } from 'react'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { NotificationComponent } from '../Notification'

afterEach(() => { cleanup(); vi.useRealTimers() })
it('places native attributes on the alert and supports numeric content and a custom close control', () => {
  const close = vi.fn()
  render(<ul><NotificationComponent title="Export" content={0} footer={() => <a href="#report">Report</a>}
    showIcon={false} closable duration={0} closeIconElement={<span>×</span>} closeButtonAriaLabel="Dismiss export"
    aria-label="Export notice" onClose={close}/></ul>)
  const alert = screen.getByRole('alert', { name: 'Export notice' })
  expect(alert.querySelector('.c-notification-content')?.textContent).toBe('0')
  expect(alert.querySelector('.c-notification-icon')).toBeNull()
  expect(screen.getByRole('link').textContent).toBe('Report')
  const button = screen.getByRole('button', { name: 'Dismiss export' })
  fireEvent.click(button)
  fireEvent.click(button)
  expect(close).toHaveBeenCalledOnce()
})

it('keeps the original deadline on ordinary updates and restarts on requested updates', () => {
  vi.useFakeTimers()
  const close = vi.fn()
  const sample = (content: string, resetOnUpdate = false) => <ul><NotificationComponent content={content}
    duration={100} resetOnUpdate={resetOnUpdate} onClose={close}/></ul>
  const view = render(sample('Started'))
  act(() => vi.advanceTimersByTime(60))
  view.rerender(sample('Working', true))
  act(() => vi.advanceTimersByTime(60))
  view.rerender(sample('Almost done'))
  act(() => vi.advanceTimersByTime(39))
  expect(close).not.toHaveBeenCalled()
  act(() => vi.advanceTimersByTime(1))
  expect(close).toHaveBeenCalledOnce()
  view.rerender(sample('Finished', true))
  act(() => vi.advanceTimersByTime(120))
  expect(close).toHaveBeenCalledOnce()
})

it('exposes the alert node and releases the deadline immediately on manual dismissal', () => {
  vi.useFakeTimers()
  const ref = createRef<HTMLLIElement>()
  const close = vi.fn()
  const initialTimers = vi.getTimerCount()
  const view = render(<ul><NotificationComponent ref={ref} closable duration={5000} onClose={close}/></ul>)
  expect(ref.current).toBe(screen.getByRole('alert'))
  expect(vi.getTimerCount()).toBe(initialTimers + 1)
  fireEvent.click(screen.getByRole('button'))
  expect(vi.getTimerCount()).toBe(initialTimers)
  expect(close).toHaveBeenCalledOnce()
  view.unmount()
  expect(ref.current).toBeNull()
})

it('uses the Cedar status and close glyphs when the slots have no overrides', () => {
  const glyphs = {
    default: 'info-circle-fill', info: 'info-circle-fill', success: 'check-circle-fill',
    warning: 'exclamation-circle-fill', danger: 'close-circle-fill',
  } as const
  const sample = (status: keyof typeof glyphs) =>
    <ul><NotificationComponent status={status} duration={0} closable /></ul>
  const view = render(sample('default'))
  expect(screen.getByRole('alert').classList.contains('c-notification--variant-standard')).toBe(true)
  for (const status of Object.keys(glyphs) as (keyof typeof glyphs)[]) {
    view.rerender(sample(status))
    expect(screen.getByRole('alert').querySelector('.c-notification-icon .c-icon-' + glyphs[status])).toBeTruthy()
    expect(screen.getByRole('button').querySelector('.c-icon-close')).toBeTruthy()
  }
})

it('ignores dismissal while hidden and starts a fresh deadline when shown again', () => {
  vi.useFakeTimers()
  const close = vi.fn()
  const sample = (mode: 'visible' | 'hidden') => <StrictMode><Activity mode={mode}>
    <ul><NotificationComponent closable duration={100} onClose={close}/></ul>
  </Activity></StrictMode>
  const view = render(sample('visible'))
  const button = screen.getByRole('button')
  act(() => vi.advanceTimersByTime(75))
  view.rerender(sample('hidden'))
  fireEvent.click(button)
  act(() => vi.advanceTimersByTime(200))
  expect(close).not.toHaveBeenCalled()
  view.rerender(sample('visible'))
  act(() => vi.advanceTimersByTime(99))
  expect(close).not.toHaveBeenCalled()
  act(() => vi.advanceTimersByTime(1))
  expect(close).toHaveBeenCalledOnce()
  view.rerender(sample('hidden'))
  const pending = vi.getTimerCount()
  view.rerender(sample('visible'))
  expect(vi.getTimerCount()).toBe(pending)
  fireEvent.click(button)
  expect(close).toHaveBeenCalledOnce()
})

it('keeps a portaled action inside a custom close icon independent from dismissal', () => {
  const close = vi.fn()
  const inspect = vi.fn()
  render(<ul><NotificationComponent closable duration={0} onClose={close}
    closeIconElement={<span>×{createPortal(<button onClick={inspect}>Inspect</button>, document.body)}</span>} /></ul>)
  fireEvent.click(screen.getByRole('button', { name: 'Inspect' }))
  expect(inspect).toHaveBeenCalledOnce()
  expect(close).not.toHaveBeenCalled()
  fireEvent.click(screen.getByRole('button', { name: 'Close notification' }))
  expect(close).toHaveBeenCalledOnce()
})
