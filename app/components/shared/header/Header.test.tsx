import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, jest } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import type { ReactNode } from "react";
import Header from "./Header";

jest.mock("react-router", () => ({
  Link: ({ to, children }: { to: string; children: ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}));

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

    expect(
      within(list).getByRole("link", { name: "About" }),
    ).toBeInTheDocument();
    expect(
      within(list).getByRole("link", { name: "Work" }),
    ).toBeInTheDocument();
    expect(
      within(list).getByRole("link", { name: "Experiments" }),
    ).toBeInTheDocument();
  });
});
