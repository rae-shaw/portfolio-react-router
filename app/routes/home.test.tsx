import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import Home, { meta } from "./home";

afterEach(cleanup);

describe("Home route", () => {
  it("renders the landing view", () => {
    render(<Home />);

    expect(
      screen.getByText("Hi! Welcome to my portfolio site!"),
    ).toBeInTheDocument();
  });

  it("defines portfolio metadata", () => {
    expect(meta({} as never)).toEqual([
      { title: "Rachael Shaw's Portfolio" },
      {
        name: "description",
        content: "Welcome to Rachael Shaw's Portfolio!",
      },
    ]);
  });
});
