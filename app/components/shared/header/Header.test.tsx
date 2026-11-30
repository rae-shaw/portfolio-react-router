import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import Header from "./Header";

afterEach(cleanup);

describe("Header", () => {
  it("renders the portfolio name", () => {
    render(<Header />);

    expect(
      screen.getByRole("heading", { name: "Rachael L Shaw", level: 1 }),
    ).toBeInTheDocument();
  });

  it("renders the primary navigation links", () => {
    render(<Header />);

    const navigation = screen.getByRole("navigation");
    const list = within(navigation).getByRole("list");

    expect(within(list).getByText("About")).toBeInTheDocument();
    expect(within(list).getByText("Work")).toBeInTheDocument();
    expect(within(list).getByText("Experiments")).toBeInTheDocument();
  });
});
