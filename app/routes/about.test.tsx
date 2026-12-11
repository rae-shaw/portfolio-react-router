import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import About from "./about";

afterEach(cleanup);

describe("About route", () => {
  it("renders the about placeholder copy", () => {
    render(<About />);

    expect(
      screen.getByText(
        "Currently gathering my thoughts (and herding a few cats) to put together a proper bio. Check back soon!",
      ),
    ).toBeInTheDocument();
  });
});
