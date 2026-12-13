import { cleanup, render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { ConfigProvider } from "../../config-provider"
import { Divider } from "../../divider"
import { Skeleton } from "../../skeleton"
import { Space } from "../../space"
import { Badge, badgeProps } from '..'

afterEach(cleanup)

it('renders a standalone dot without content even when dot is false', () => {
  const view = render(<Badge dot={false} description="" />)
  expect(view.container.querySelector('.c-badge--mode-inline .c-badge__dot-content')).toBeTruthy()
  expect(view.container.querySelector('.c-badge__description-wrapper')).toBeNull()
})

it('retains physical floating offsets in RTL and uses only the block offset inline', () => {
  const view = render(<Badge content={5} dir="rtl" position="bottom-left" offsetX={-4} offsetY={3}>Mail</Badge>)
  const wrapper = view.container.querySelector<HTMLElement>('.c-badge__content-wrapper')!
  expect(wrapper.style.marginLeft).toBe('-4px')
  expect(wrapper.style.marginBottom).toBe('3px')
  view.rerender(<Badge content={5} mode="inline" inlinePosition="start" offsetX={4} offsetY={-2}>Mail</Badge>)
  expect(wrapper.style.marginLeft).toBe('')
  expect(wrapper.style.marginBlockStart).toBe('-2px')
  using warnings = vi.spyOn(console, 'warn').mockImplementation(() => {})
  view.rerender(<Badge content={5} offsetX={Infinity} offsetY={NaN}>Mail</Badge>)
  expect(wrapper.style.cssText).toBe('')
  expect(warnings).toHaveBeenCalledWith('[Badge] Invalid offsetX: Infinity')
  expect(warnings).toHaveBeenCalledWith('[Badge] Invalid offsetY: NaN')
})

it('applies count visibility before custom content and supports uncapped counts', () => {
  using warnings = vi.spyOn(console, 'warn').mockImplementation(() => {})
  const view = render(<Badge badgeContent={<b>New</b>} content={-1}>Mail</Badge>)
  expect(view.queryByText('New')).toBeNull()
  expect(warnings).toHaveBeenCalledWith('[Badge] Invalid content: -1')
  view.rerender(<Badge content={0} showZero dot badgeContent={<b>New</b>}>Mail</Badge>)
  expect(view.getByText('New').parentElement?.classList.contains('c-badge__custom-dot')).toBe(true)
  view.rerender(<Badge content={101} max={0} />)
  expect(view.getByText('101')).toBeTruthy()
  view.rerender(<Badge content={101} max={NaN} />)
  expect(view.getByText('99+')).toBeTruthy()
  expect(warnings).toHaveBeenCalledWith('[Badge] Invalid max: NaN')
})

it('allows explicit props to override configured defaults', () => {
  Badge.setPropsDefaults({max: 4})
  try {
    const view = render(<Badge content={8} />)
    expect(view.getByText('4+')).toBeTruthy()
    view.rerender(<Badge content={8} max={9} />)
    expect(view.getByText('8')).toBeTruthy()
    expect(badgeProps.content.validator(Infinity)).toBe(false)
  } finally {
    Badge.setPropsDefaults({max: undefined})
  }
})

it("keeps the inbox counter, separator and loading placeholders scoped across provider changes", () => {
  const tree = (prefixCls: string, count: number) => <ConfigProvider prefixCls={prefixCls}>
    <Space split="·">
      <Badge content={count} max={3} showZero>Inbox</Badge>
      <Divider color="teal" description="Messages" />
      <Skeleton loading={count > 0} title rows={2}>Ready</Skeleton>
      <Skeleton.Line rows={2} /><Skeleton.Shape shape="circle" />
    </Space>
  </ConfigProvider>
  const view = render(tree("mail", 4))
  expect(view.container.querySelector(".mail-badge__content")?.textContent).toBe("3+")
  expect(view.container.querySelectorAll(".mail-skeleton__row .mail-skeleton__shimmer")).toHaveLength(2)
  view.rerender(tree("desk", 0))
  expect(view.container.querySelector(".desk-space__item .desk-badge__content")?.textContent).toBe("0")
  expect(view.container.querySelector(".desk-divider__text")?.textContent).toBe("Messages")
  expect(view.container.querySelector<HTMLElement>(".desk-divider")?.style.getPropertyValue("--c-divider-color")).toBe("teal")
  expect(view.container.querySelector(".desk-skeleton")?.textContent).toBe("Ready")
  expect(view.container.querySelectorAll(".desk-skeleton-line__row")).toHaveLength(2)
  expect(view.container.querySelector(".desk-skeleton-shape--circle")).toBeTruthy()
  expect(view.container.querySelector('[class^="mail-"]')).toBeNull()
})

it('distinguishes omitted slots from explicitly empty children and badge content', () => {
  const view = render(<Badge description="Fallback" content={7} />);
  const root = () => view.container.firstElementChild!;
  expect(view.getByText('Fallback')).toBeTruthy();
  expect(view.getByText('7')).toBeTruthy();

  view.rerender(<Badge description="Fallback" content={7} badgeContent={null}>{null}</Badge>);
  expect(root().classList.contains('c-badge--mode-floating')).toBe(true);
  expect(root().querySelector('.c-badge__description-wrapper')?.textContent).toBe('');
  expect(root().querySelector('.c-badge__custom-dot')?.textContent).toBe('');
  expect(view.queryByText('Fallback')).toBeNull();
  expect(view.queryByText('7')).toBeNull();

  view.rerender(<Badge content={7} />);
  expect(root().classList.contains('c-badge--mode-inline')).toBe(true);
  expect(root().querySelector('.c-badge__description-wrapper')).toBeNull();
  expect(view.getByText('7')).toBeTruthy();
});

it('supports tonal variant with semantic status and custom color', () => {
  expect(badgeProps.variant.validator('tonal')).toBe(true)
  const view = render(<Badge variant="tonal" status="primary" content="New" />)
  const root = view.container.firstElementChild!
  expect(root.classList.contains('c-badge--variant-tonal')).toBe(true)
  expect(root.classList.contains('c-badge--status-primary')).toBe(true)
  view.rerender(<Badge variant="tonal" color="#7816ff" content="Custom" />)
  const content = view.container.querySelector<HTMLElement>('.c-badge__content')!
  expect(content.style.color).toBe('rgb(120, 22, 255)')
})
