import { type PropsWithChildren } from 'react'
import { ConfigProvider } from '../../config-provider'
import { act, fireEvent, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { Notification } from '../index'

afterEach(async () => { await act(async () => Notification.clear()); vi.useRealTimers() })
it('updates an active ID in place and silently clears only its corner', async () => {
  const close = vi.fn()
  await act(async () => {
    Notification.default({id:'a', variant:'outline', content:'Working', duration:0, onClose:close})
    Notification.error({id:'a', content:'Other corner', position:'bottom-left', duration:0})
  })
  const first = screen.getByText('Working').closest('li')
  expect(first?.classList.contains('c-notification--variant-outline')).toBe(true)
  expect(first?.classList.contains('c-notification-default')).toBe(true)
  const otherCorner = screen.getByText('Other corner').closest('li')
  expect(otherCorner?.classList.contains('c-notification-danger')).toBe(true)
  expect(otherCorner?.classList.contains('c-notification--variant-standard')).toBe(true)
  await act(async () => { Notification.success({id:'a', variant:'standard', content:'Ready', closable:true, closeButtonAriaLabel:'Dismiss job'}) })
  expect(screen.getByText('Ready').closest('li')).toBe(first)
  expect(first?.classList.contains('c-notification--variant-standard')).toBe(true)
  expect(first?.classList.contains('c-notification--variant-outline')).toBe(false)
  expect(screen.getByRole('button',{name:'Dismiss job'})).toBeTruthy()
  await act(async () => Notification.clear('top-right'))
  expect(screen.queryByText('Ready')).toBeNull()
  expect(screen.getByText('Other corner')).toBeTruthy()
  expect(close).not.toHaveBeenCalled()
})

it('releases the ID before invoking onClose and protects a replacement from stale handles', async () => {
  const close = vi.fn(() => Notification.info({id:'job', content:'Replacement', duration:0}))
  let old!: ReturnType<typeof Notification.info>
  await act(async () => { old = Notification.info({id:'job',content:'Original',duration:0,onClose:close}) })
  await act(async () => Notification.remove('job'))
  await act(async () => old.close())
  expect(screen.getAllByRole('alert')).toHaveLength(1)
  expect(screen.getByText('Replacement')).toBeTruthy()
  expect(close).toHaveBeenCalledExactlyOnceWith('job')
})

it('removes only the matching entries present when removing an ID across corners', async () => {
  const oldClose = vi.fn(), replacementClose = vi.fn()
  await act(async () => {
    Notification.info({id:'job', content:'Original right', duration:0, onClose: () => {
      Notification.clear('bottom-left')
      Notification.success({id:'job', position:'bottom-left', content:'Replacement left', duration:0, onClose:replacementClose})
    }})
    Notification.info({id:'job', position:'bottom-left', content:'Original left', duration:0, onClose:oldClose})
    Notification.info({id:'job', position:'bottom-right', content:'Original bottom', duration:0})
  })
  await act(async () => Notification.remove('job'))

  expect(screen.getByText('Replacement left')).toBeTruthy()
  expect(screen.queryByText('Original right')).toBeNull()
  expect(screen.queryByText('Original left')).toBeNull()
  expect(screen.queryByText('Original bottom')).toBeNull()
  expect(oldClose).not.toHaveBeenCalled()
  expect(replacementClose).not.toHaveBeenCalled()
})

it('releases a notification whose close callback throws', async () => {
  const error = new Error('Close callback failed')
  let old!: ReturnType<typeof Notification.info>
  await act(async () => {
    old = Notification.info({
      id: 'export',
      content: 'Previous export',
      duration: 0,
      onClose: () => { throw error },
    })
  })
  await act(async () => {
    expect(() => old.close()).toThrow(error)
    Notification.info({ id: 'export', content: 'New export', duration: 0 })
  })
  expect(screen.queryByText('Previous export')).toBeNull()
  await act(async () => old.close())
  expect(screen.getByText('New export')).toBeTruthy()
})

it('resets a same-ID timer only when the update supplies a duration', async () => {
  vi.useFakeTimers()
  const done = vi.fn()
  await act(async () => { Notification.info({id:'timed',content:'Starting',duration:100,onClose:done}) })
  await act(async () => { vi.advanceTimersByTime(70); Notification.info({id:'timed',content:'Keep working',duration:80}) })
  await act(async () => { vi.advanceTimersByTime(40); Notification.success({id:'timed',content:'Nearly done'}) })
  await act(async () => vi.advanceTimersByTime(39))
  expect(done).not.toHaveBeenCalled()
  await act(async () => vi.advanceTimersByTime(1))
  expect(done).toHaveBeenCalledExactlyOnceWith('timed')
})

it.each(['handle', 'clear'] as const)('cancels the lifetime timer when %s starts an exit transition', async mode => {
  vi.useFakeTimers()
  const schedule = vi.spyOn(globalThis, 'setTimeout')
  const cancel = vi.spyOn(globalThis, 'clearTimeout')
  const closed = vi.fn()
  try {
    let handle!: ReturnType<typeof Notification.info>
    await act(async () => {
      handle = Notification.info({
        id: 'slow-exit', content: 'Leaving', duration: 5000, onClose: closed,
        style: { transitionProperty: 'opacity', transitionDuration: '1s', transitionDelay: '0s' },
      })
    })
    const timerIndex = schedule.mock.calls.findIndex(([, duration]) => duration === 5000)
    expect(timerIndex).toBeGreaterThanOrEqual(0)
    const lifetime = schedule.mock.results[timerIndex]!.value

    await act(async () => { if (mode === 'handle') handle.close(); else Notification.clear('top-right') })

    expect(screen.getByText('Leaving')).toBeTruthy()
    expect(cancel).toHaveBeenCalledWith(lifetime)
    expect(closed).toHaveBeenCalledTimes(mode === 'handle' ? 1 : 0)
    await act(async () => vi.advanceTimersByTime(1200))
    expect(screen.queryByText('Leaving')).toBeNull()
  } finally {
    await act(async () => vi.runOnlyPendingTimers())
    cancel.mockRestore()
    schedule.mockRestore()
  }
})

it('keeps the corner context until its queue closes and uses the latest close callback', async () => {
  vi.useFakeTimers()
  const original = vi.fn(), updated = vi.fn(), other = vi.fn()
  const Warehouse = ({ children }: PropsWithChildren) => <ConfigProvider prefixCls="warehouse">{children}</ConfigProvider>
  const Office = ({ children }: PropsWithChildren) => <ConfigProvider prefixCls="office">{children}</ConfigProvider>
  let handle!: ReturnType<typeof Notification.info>
  await act(async () => {
    handle = Notification.info({ id: 'job', contextWrapper: Warehouse, content: 'Preparing', duration: 0, onClose: original })
    Notification.warning({ position: 'bottom-left', contextWrapper: Office, content: 'Reminder', duration: 100, onClose: other })
  })
  await act(async () => {
    Notification.success({ id: 'job', contextWrapper: Office, content: 'Ready', closable: true, onClose: updated })
  })
  const item = screen.getByText('Ready').closest('li')!
  expect(item.classList.contains('warehouse-notification-success')).toBe(true)
  expect(item.parentElement?.classList.contains('warehouse-notification-list-top-right')).toBe(true)
  expect(screen.getByText('Reminder').closest('ul')?.classList.contains('office-notification-list-bottom-left')).toBe(true)
  await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Close notification' })) })
  await act(async () => { handle.close(); vi.advanceTimersByTime(100) })
  expect(updated.mock.calls).toEqual([['job']])
  expect(original).not.toHaveBeenCalled()
  expect(other).toHaveBeenCalledOnce()
  await act(async () => { Notification.info({ contextWrapper: Office, content: 'New queue', duration: 0 }) })
  expect(screen.getByText('New queue').closest('ul')?.classList.contains('office-notification-list-top-right')).toBe(true)
})

it('gives a same-ID replacement its full duration after a scoped clear', async () => {
  vi.useFakeTimers()
  const oldClosed = vi.fn(), replacementClosed = vi.fn()
  let previous!: ReturnType<typeof Notification.info>
  await act(async () => {
    previous = Notification.info({ id: 'batch', content: 'Old batch', duration: 50, onClose: oldClosed })
    Notification.info({ id: 'batch', content: 'Other corner', position: 'bottom-left', duration: 0 })
  })
  const sibling = screen.getByText('Other corner').closest('li')
  await act(async () => {
    vi.advanceTimersByTime(30)
    Notification.clear('top-right')
    Notification.success({ id: 'batch', content: 'New batch', duration: 100, onClose: replacementClosed })
  })
  await act(async () => { previous.close(); vi.advanceTimersByTime(99) })
  expect(oldClosed).not.toHaveBeenCalled()
  expect(replacementClosed).not.toHaveBeenCalled()
  expect(screen.getByText('New batch')).toBeTruthy()
  expect(screen.getByText('Other corner').closest('li')).toBe(sibling)
  await act(async () => vi.advanceTimersByTime(1))
  expect(replacementClosed).toHaveBeenCalledExactlyOnceWith('batch')
})

it('reports rejected close notifications after removing the item and releasing its ID', async () => {
  const report = vi.fn()
  vi.stubGlobal('reportError', report)
  const failure = new Error('Notification onClose failed')
  const listener = vi.fn(() => ({
    then(_resolve: unknown, reject: (error: Error) => void) { reject(failure) },
  }))
  try {
    await act(async () => {
      Notification.info({
        id: 'export', duration: 0, content: 'Old export', onClose: listener,
        closable: true, closeButtonAriaLabel: 'Dismiss export',
      })
    })
    await act(async () => {
      fireEvent.click(screen.getByRole('button', {name:'Dismiss export'}))
      Notification.success({ id: 'export', duration: 0, content: 'Replacement export' })
    })
    expect(listener).toHaveBeenCalledExactlyOnceWith('export')
    expect(report).toHaveBeenCalledExactlyOnceWith(failure)
    expect(screen.queryByText('Old export')).toBeNull()
    expect(screen.getByText('Replacement export')).toBeTruthy()
  } finally {
    vi.unstubAllGlobals()
  }
})
