import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import Experiments from "./experiments";

afterEach(cleanup);

describe("Experiments route", () => {
  it("renders the experiments placeholder copy", () => {
    render(<Experiments />);

    expect(
      screen.getByText(
        "Still tidying up the playground. I’ll be dropping weird little builds, code sketches, and side projects here soon.",
      ),
    ).toBeInTheDocument();
  });
});
