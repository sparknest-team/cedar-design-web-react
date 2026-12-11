import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Empty } from "../index";
import { ConfigProvider, cedarEnUS } from "../../index";
afterEach(cleanup);

it("renders the product language, named image size, and bubbling action", () => {
  const action = vi.fn();
  const view = render(<ConfigProvider locale={cedarEnUS}>
    <Empty onClick={action} imageSize="xs" extra={<button>Reload</button>} />
  </ConfigProvider>);
  expect(screen.getByText("No Data")).toBeTruthy();
  expect(view.container.querySelector(".c-empty__image--xs svg")?.getAttribute("aria-hidden")).toBe("true");
  fireEvent.click(screen.getByRole("button"));
  expect(action).toHaveBeenCalledTimes(1);
});
it("updates image and content overrides independently", () => {
  const view = render(<Empty imageUrl="/image.png" imageSize={32} alt="Archive" description="Fallback" />);
  expect(screen.getByRole("img", {name:"Archive"}).parentElement?.style.width).toBe("32px");
  view.rerender(<Empty imageUrl="/image.png" image={<b>Icon</b>} imageSize="2rem" description="Fallback">Local</Empty>);
  expect(screen.getByText("Icon").parentElement?.style.fontSize).toBe("2rem");
  expect(screen.queryByRole("img")).toBeNull();
  expect(screen.queryByText("Fallback")).toBeNull();
  expect(screen.getByText("Local")).toBeTruthy();
  view.rerender(<Empty showIcon={false} showDescription={false} extra="Action" />);
  expect(view.container.querySelector(".c-empty__image")).toBeNull();
  expect(view.container.querySelector(".c-empty__description")).toBeNull();
  expect(screen.getByText("Action")).toBeTruthy();
});

it("guards recursive configured empties and restores the override when local content disappears", () => {
  const override = vi.fn(() => <><b>Global</b><Empty /></>);
  const tree = (local?: string) => <ConfigProvider renderEmpty={override}><Empty description={local} /></ConfigProvider>;
  const view = render(tree());
  expect(override).toHaveBeenCalledWith({component:"empty"});
  expect(screen.getByText("Global")).toBeTruthy();
  expect(screen.getByText("暂无数据")).toBeTruthy();
  view.rerender(tree("Local"));
  expect(screen.queryByText("Global")).toBeNull();
  expect(screen.getByText("Local")).toBeTruthy();
  view.rerender(tree());
  expect(screen.getByText("Global")).toBeTruthy();
});
