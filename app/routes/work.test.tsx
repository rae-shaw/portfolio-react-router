import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "@jest/globals";
import "@testing-library/jest-dom/jest-globals";
import Work from "./work";

afterEach(cleanup);

describe("Work route", () => {
  it("renders the work placeholder copy", () => {
    render(<Work />);

    expect(
      screen.getByText(
        "The portfolio is warming up! I’m currently organizing my latest work and getting everything presentable. Come back soon to see it in action.",
      ),
    ).toBeInTheDocument();
  });
});
