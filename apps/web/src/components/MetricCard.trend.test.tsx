import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { MetricCard } from "@base-front/ui";

afterEach(cleanup);

describe("MetricCard trend indicator", () => {
  it("renders an upward trend in green with ▲", () => {
    render(
      <MetricCard
        label="Órdenes del mes"
        value={42}
        trend={{ dir: "up", text: "8% vs mes anterior" }}
      />
    );

    const trend = screen.getByText(/8% vs mes anterior/);
    expect(trend.textContent).toContain("▲");
    expect(trend.className).toContain("text-green-600");
  });

  it("renders a downward trend in red with ▼", () => {
    render(
      <MetricCard
        label="Órdenes del mes"
        value={42}
        trend={{ dir: "down", text: "3% vs mes anterior" }}
      />
    );

    const trend = screen.getByText(/3% vs mes anterior/);
    expect(trend.textContent).toContain("▼");
    expect(trend.className).toContain("text-red-600");
  });

  it("renders nothing trend-related when trend is omitted", () => {
    render(<MetricCard label="Aprobados" value={7} />);

    expect(screen.queryByText(/▲|▼/)).toBeNull();
  });
});
