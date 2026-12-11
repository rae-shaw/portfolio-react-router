import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import Landing from "./Landing";

afterEach(cleanup);

describe("Landing", () => {
  it("renders the welcome message", () => {
    render(<Landing />);

    expect(
      screen.getByText("Hi! Welcome to my portfolio site!"),
    ).toBeInTheDocument();
    expect(
      screen.getByText("I build accessible web experiences."),
    ).toBeInTheDocument();
  });

  it("renders the current professional summary", () => {
    render(<Landing />);

    expect(
      screen.getByText(
        "I'm a frontend engineer specializing in accessibility, design systems, and engineering architecture.",
      ),
    ).toBeInTheDocument();
    expect(screen.queryByText(/specializing in React/)).not.toBeInTheDocument();
  });

  it("renders the headshot with descriptive alternative text", () => {
    render(<Landing />);

    expect(
      screen.getByRole("img", {
        name: "Headshot of a woman with magenta hair smiling",
      }),
    ).toBeInTheDocument();
  });
});
