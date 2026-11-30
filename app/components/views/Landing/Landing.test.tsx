import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import Landing from "./Landing";

afterEach(cleanup);

describe("Landing", () => {
  it("renders the header and welcome content", () => {
    render(<Landing />);

    expect(
      screen.getByRole("heading", { name: "Rachael L Shaw", level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Hi! Welcome to my portfolio site!"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("I build accessible web experiences."),
    ).toBeInTheDocument();
  });

  it("renders the professional summary and cat illustration", () => {
    render(<Landing />);

    const main = screen.getByRole("main");
    expect(
      within(main).getByText(
        "Frontend engineer specializing in React, accessibility, design systems, and engineering architecture.",
      ),
    ).toBeInTheDocument();
    expect(within(main).getByRole("img")).toBeInTheDocument();
  });
});
